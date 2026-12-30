#!/usr/bin/env bash
# Every 5 minutes on the Oracle box: when .server/upload-service changed on main, update the running
# upload.zaes.dev service. cron-sync.sh puts this in the crontab, so it needs no setup of its own.
#
# The new version is first started next to the live one, on a spare port and with an empty folder. Only if it
# answers are the files copied over and the service restarted. If the live one then does not come up, the old files
# go back. .env, uploads/, keys.json, hashes.json and node_modules/ are never touched.
#
# https://upload.zaes.dev/deployed.json shows the version that runs, and why an update was held back.
# Optional in ~/.zaes-sync.env: UPLOAD_SERVICE_DIR, if the service cannot be found by itself.
set -euo pipefail
HOME_DIR="$HOME/.zaes-upload"; mkdir -p "$HOME_DIR"
exec 9>"$HOME_DIR/lock"; flock -n 9 || exit 0

if [ -f "$HOME/.zaes-sync.env" ]; then set -a; . "$HOME/.zaes-sync.env"; set +a; fi
REPO="${ZAES_REPO:-$HOME/src/zaes-repo}"
PROC="${ZAES_PROC:-/proc}"
SRC=.server/upload-service
STATE="$HOME_DIR/done"      # the version that was last installed
HELD="$HOME_DIR/held"       # the version that was held back, so that it is tried once and not every 5 minutes
STAGE="$HOME_DIR/stage"
BACKUP="$HOME_DIR/backup"
MARK='Upload service running on port'
SERVICE=""; VERSION=""; TRIAL=""; SUDO=""

log() { echo "$(date -Is) $*"; }
peek() { "$@" 2>/dev/null || sudo -n "$@" 2>/dev/null; }   # the service may run as another user
trap '[ -z "$TRIAL" ] || kill "$TRIAL" 2>/dev/null || true' EXIT

# Fixed phrases only: this file is public. It is in public/, so every version of the service shows it.
note() {
  [ -n "$SERVICE" ] || return 0
  printf '{"version":"%s","held":"%s","at":"%s"}\n' "$1" "$2" "$(date -Is)" | $SUDO tee "$SERVICE/public/deployed.json" >/dev/null || true
}
hold() {
  log "held back $VERSION: $1"
  echo "$VERSION" > "$HELD"
  note "$(cat "$STATE" 2>/dev/null || true)" "$1"
  exit 1
}

if [ -n "${GITHUB_TOKEN:-}" ]; then   # through env, not argv
  export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=http.https://github.com/.extraheader
  export GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 -w0)"
fi

cd "$REPO"
if [ "$(git rev-parse --is-shallow-repository)" = true ]; then git fetch -q --unshallow origin main; else git fetch -q origin main; fi
VERSION=$(git rev-parse --short=10 "origin/main:$SRC")
if [ "$(cat "$STATE" 2>/dev/null)" = "$VERSION" ] || [ "$(cat "$HELD" 2>/dev/null)" = "$VERSION" ]; then exit 0; fi

# Which process is it, and in which folder?
PID=""
for p in "$PROC"/[0-9]*; do
  script=$(peek cat "$p/cmdline" | tr '\0' '\n' | grep -m1 -E '(^|/)server\.js$' || true)
  [ -n "$script" ] || continue
  case "$script" in /*) ;; *) script="$(peek readlink "$p/cwd" || true)/$script" ;; esac
  dir=$(dirname "$script")
  [ -z "${UPLOAD_SERVICE_DIR:-}" ] || [ "$dir" = "$UPLOAD_SERVICE_DIR" ] || continue
  [ "$dir" != "$STAGE" ] || continue
  if peek grep -q "$MARK" "$dir/server.js"; then PID=${p##*/}; SERVICE=$dir; break; fi
done
[ -n "$PID" ] || { log "the upload service is not running here, nothing done"; exit 1; }
[ -w "$SERVICE" ] && [ -w "$SERVICE/server.js" ] || SUDO="sudo -n"
NODE=$(peek readlink "$PROC/$PID/exe")

# How is it kept running? Found out before anything is changed.
pm_id=$(peek cat "$PROC/$PID/environ" | tr '\0' '\n' | sed -n 's/^pm_id=//p' | head -1 || true)
group=$(peek cat "$PROC/$PID/cgroup" | tail -1 || true)
unit=$(printf '%s' "$group" | grep -oE '[^/]+\.service$' || true)
if [ -n "$pm_id" ]; then
  PM2=$(PATH="$(dirname "$NODE"):$PATH" command -v pm2 || true)
  [ -n "$PM2" ] || hold "pm2 was not found"
  restart() { PATH="$(dirname "$NODE"):$PATH" "$PM2" restart "$pm_id" >/dev/null 9>&-; }
elif [ -n "$unit" ] && [[ "$group" == */user@* ]]; then
  export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
  restart() { systemctl --user restart "$unit"; }
elif [ -n "$unit" ]; then
  sudo -n true 2>/dev/null || hold "restarting the service needs a password"
  restart() { sudo -n systemctl restart "$unit"; }
else
  hold "it is not known how to restart the service"
fi
log "$VERSION: updating $SERVICE (${unit:-pm2 $pm_id})"

# A file that was edited on the box itself is not in git, and copying over it would lose that edit.
known=$(git rev-list --objects origin/main -- "$SRC" | cut -d' ' -f1)
for f in $(git ls-tree -r --name-only "origin/main:$SRC" | grep -E '\.(js|html)$'); do
  peek test -f "$SERVICE/$f" || continue
  hash=$(peek cat "$SERVICE/$f" | tr -d '\r' | git hash-object --stdin)
  grep -q "$hash" <<< "$known" || hold "$f was edited on the server"
done

# Try it next to the live one.
rm -rf "$STAGE"; mkdir -p "$STAGE"
git archive "origin/main:$SRC" | tar -x -C "$STAGE"
ln -s "$SERVICE/node_modules" "$STAGE/node_modules"
trial_port=${ZAES_TRIAL_PORT:-38917}
( cd "$STAGE" && exec env API_KEY=trial PORT="$trial_port" "$NODE" server.js ) > "$HOME_DIR/trial.log" 2>&1 9>&- &
TRIAL=$!
answers() { curl -fsS -m 3 "http://127.0.0.1:$1/health" 2>/dev/null; }
ok=""
for _ in $(seq 20); do
  kill -0 "$TRIAL" 2>/dev/null || break
  if answers "$trial_port" >/dev/null; then ok=1; break; fi
  sleep 0.5
done
kill "$TRIAL" 2>/dev/null || true; wait "$TRIAL" 2>/dev/null || true; TRIAL=""
if [ -z "$ok" ]; then
  tail -5 "$HOME_DIR/trial.log"
  if grep -q 'Cannot find module' "$HOME_DIR/trial.log"; then hold "it needs a package that is not installed"; fi
  hold "the new version does not start"
fi

# Keep the old files, copy the new ones, restart.
files=$(git ls-tree -r --name-only "origin/main:$SRC")
rm -rf "$BACKUP"; mkdir -p "$BACKUP"
for f in $files; do
  peek test -f "$SERVICE/$f" || continue
  mkdir -p "$BACKUP/$(dirname "$f")"; peek cat "$SERVICE/$f" > "$BACKUP/$f"
done
put() {   # from which folder. Written into the file that is there, so its owner stays.
  local f
  for f in $files; do
    [ -f "$1/$f" ] || continue
    $SUDO mkdir -p "$SERVICE/$(dirname "$f")"
    $SUDO tee "$SERVICE/$f" < "$1/$f" >/dev/null
  done
}
port=$(peek cat "$SERVICE/.env" | tr -d '\r' | sed -n 's/^PORT=["'\'']\{0,1\}\([0-9]*\).*/\1/p' | tail -1 || true)
port=${port:-3001}
live() {   # answering, still answering a little later, and no longer the process from before
  for _ in $(seq 15); do
    if [ ! -d "$PROC/$PID" ] && answers "$port" >/dev/null; then
      sleep 2
      if answers "$port" >/dev/null; then return 0; fi
    fi
    sleep 1
  done
  return 1
}
put "$STAGE"
if restart && live; then
  echo "$VERSION" > "$STATE"; rm -rf "$HELD" "$STAGE"
  note "$VERSION" ""
  log "$VERSION is live"
else
  put "$BACKUP"
  restart || true
  if live; then log "the old version is back"; else log "THE SERVICE DOES NOT ANSWER"; fi
  hold "the new version did not come up, the old one was put back"
fi
