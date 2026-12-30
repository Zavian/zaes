#!/usr/bin/env bash
# Runs update-upload.sh against a real copy of the upload service under systemd, with its own git remote and home
# folder. Made for a throwaway machine (GitHub Actions): it installs a systemd service.
set -euo pipefail
[ -n "${CI:-}" ] || { echo "only for a throwaway machine, set CI=1 to run it anyway"; exit 1; }
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
UNIT_DIR="${UNIT_DIR:-/etc/systemd/system}"
T=$(mktemp -d); export HOME="$T/home"; PORT=38916
SRC=.server/upload-service; LIVE="$T/live"; WORK="$T/work"
mkdir -p "$HOME/src" "$LIVE" "$WORK"
git config --global user.name test; git config --global user.email test@example.com
git config --global init.defaultBranch main; git config --global core.autocrlf false
bad=0
check() { if eval "$2"; then echo "PASS $1"; else echo "FAIL $1"; bad=1; cat "$T/out" 2>/dev/null || true; fi; }
health() { curl -fsS -m 3 "http://127.0.0.1:$PORT/health" || true; }
status() { curl -fsS -m 3 "http://127.0.0.1:$PORT/deployed.json" || true; }
runs() { diff -q --strip-trailing-cr "$1" "$LIVE/server.js" >/dev/null && [[ $(health) == *ok* ]]; }
newest() { git -C "$WORK" rev-parse --short=10 "HEAD:$SRC"; }
push() { git -C "$WORK" add -A; git -C "$WORK" commit -qm "$1"; git -C "$WORK" push -q origin HEAD:main; }
update() { bash "$ROOT/tools/deploy/update-upload.sh" > "$T/out" 2>&1 || true; }

# The remote starts with a slightly older service.
git init -q --bare "$T/remote.git"; git init -q "$WORK"; git -C "$WORK" remote add origin "$T/remote.git"
mkdir -p "$WORK/$SRC"; cp -r "$ROOT/$SRC/." "$WORK/$SRC/"; rm -rf "$WORK/$SRC/node_modules"
echo '* text=auto' > "$WORK/.gitattributes"; echo "// older" >> "$WORK/$SRC/server.js"; push old
git clone -q "$T/remote.git" "$HOME/src/zaes-repo"

cp -r "$WORK/$SRC/." "$LIVE/"
( cd "$LIVE" && ${NPM_INSTALL:-npm install --silent --no-save --no-audit --no-fund express@4 multer sharp dotenv} )
printf 'API_KEY=live-key\nPORT=%s\n' "$PORT" > "$LIVE/.env"
mkdir -p "$LIVE/uploads"; echo '{"mine":1}' > "$LIVE/keys.json"; echo picture > "$LIVE/uploads/a.png"
sudo tee "$UNIT_DIR/upload-test.service" >/dev/null <<UNIT
[Service]
User=$(id -un)
WorkingDirectory=$LIVE
ExecStart=$(command -v node) server.js
UNIT
sudo systemctl daemon-reload; sudo systemctl start upload-test.service
trap 'sudo systemctl stop upload-test.service; sudo rm -f "$UNIT_DIR/upload-test.service"' EXIT
for _ in $(seq 20); do [ -z "$(health)" ] || break; sleep 0.5; done
check "the old service runs" '[[ $(health) == *ok* ]]'
[ $bad = 0 ] || exit 1

cp "$ROOT/$SRC/server.js" "$WORK/$SRC/server.js"; push new; good=$(newest)
update
check "a change on main goes live" '[[ $(status) == *"\"version\":\"$good\""* ]] && runs "$ROOT/$SRC/server.js"'
check "key, files and settings are still there" 'grep -q live-key "$LIVE/.env" && grep -q mine "$LIVE/keys.json" && [ -f "$LIVE/uploads/a.png" ] && [ -d "$LIVE/node_modules" ]'
update
check "without a change nothing happens" '[ ! -s "$T/out" ]'

echo 'this is not code (' >> "$WORK/$SRC/server.js"; push broken; update
check "a version that does not start is held back" '[[ $(status) == *"\"version\":\"$good\""*"does not start"* ]] && runs "$ROOT/$SRC/server.js"'
update
check "and is tried only once" '[ ! -s "$T/out" ]'

{ echo "require('a-package-nobody-has');"; cat "$ROOT/$SRC/server.js"; } > "$WORK/$SRC/server.js"; push package; update
check "a missing package is held back, and says so" '[[ $(status) == *"\"version\":\"$good\""*package* ]]'

{ echo "if (require('fs').existsSync('.env')) process.exit(1);"; cat "$ROOT/$SRC/server.js"; } > "$WORK/$SRC/server.js"; push dies; update
check "a version that dies with the real settings is put back" '[[ $(status) == *"\"version\":\"$good\""*"put back"* ]] && runs "$ROOT/$SRC/server.js"'

{ cat "$ROOT/$SRC/server.js"; echo "// fixed"; } > "$WORK/$SRC/server.js"; push fixed; fixed=$(newest); update
check "the next good version goes live" '[[ $(status) == *"\"version\":\"$fixed\""* && $(status) == *"\"held\":\"\""* ]] && runs "$WORK/$SRC/server.js"'

echo "// by hand" >> "$LIVE/server.js"
echo "// next" >> "$WORK/$SRC/server.js"; push next; update
check "an edit made on the server is not overwritten" 'grep -q "by hand" "$LIVE/server.js" && [[ $(status) == *"edited on the server"* ]]'

# cron-sync.sh puts the updater in the crontab: once, and without losing what is there.
mkdir -p "$T/bin"; printf '#!/bin/sh\nif [ "$1" = -l ]; then [ -f "%s" ] && cat "%s"; else cat > "%s.new" && mv "%s.new" "%s"; fi\n' "$T/tab" "$T/tab" "$T/tab" "$T/tab" "$T/tab" > "$T/bin/crontab"; chmod +x "$T/bin/crontab"
block=$(sed -n '/^if jobs=/,/^fi$/p' "$ROOT/tools/deploy/cron-sync.sh")
install() { PATH="$T/bin:$PATH" REPO=/repo bash -euo pipefail -c "log() { :; }; $block"; }
install; check "no readable crontab: left alone" '[ ! -f "$T/tab" ]'
printf '# mine\n1 2 * * * other\n0 5 * * * /repo/tools/deploy/cron-sync.sh\n' > "$T/tab"; install; install
check "the crontab gets one line more" '[ "$(wc -l < "$T/tab")" -eq 4 ] && [ "$(grep -c update-upload.sh "$T/tab")" -eq 1 ] && grep -q "other" "$T/tab"'
exit $bad
