# zaes.dev

Personal site and portfolio of Emanuele Sbabo: web developer and QA analyst based in Leiden, Netherlands.

**Live at [zaes.dev](https://zaes.dev)**

## What's on it

- **Work**: the company websites I look after, live webinars, testing, and 100+ domains.
- **Outside work**: the D&D world I've run since 2018, and the tools I build around it.
- **Project pages**: [Scriptorium](https://zaes.dev/projects/scriptorium), [One world, three campaigns](https://zaes.dev/projects/aclorth), [Tabletop Simulator toolset](https://zaes.dev/projects/tabletop-toolset), [RPG Card Creator](https://zaes.dev/projects/rpg-card-creator).
- **CV**: as a [PDF](https://zaes.dev/cv.pdf).

## How it's built

React, TypeScript, Vite and plain CSS. Every page is prerendered to static HTML at build time and deployed to GitHub Pages on each push to `main`. React only runs during the build, so the browser gets plain HTML and CSS.

`npm run dev` builds the site and serves it on port 3000. Run it again after a change.

All copy lives in `src/content/`, so updating the site means editing those files: page text, metadata, sitemap and `llms.txt` are generated from them.

The font is [Mona Sans](https://github.com/github/mona-sans), under the SIL Open Font License.

## Contact

[hello@zaes.dev](mailto:hello@zaes.dev) · [GitHub](https://github.com/Zavian) · [LinkedIn](https://www.linkedin.com/in/emanuele-sbabo-5b153b331/)
