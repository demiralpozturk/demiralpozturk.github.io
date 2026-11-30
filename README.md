# demiralpozturk.github.io

Personal portfolio of **Demiralp Öztürk**, full-stack software engineer in İstanbul.

Live at **https://demiralpozturk.github.io/** (English) and **https://demiralpozturk.github.io/tr/** (Türkçe).

## How it works

A static site with no framework and no runtime dependencies:

- `src/` holds the source: one module per page section (`src/sections/`), CSS partials (`src/css/`) and a small generator (`src/build.mjs`).
- `node src/build.mjs` (or `npm run build`) writes `index.html`, `tr/index.html` and `404.html`. CSS is inlined into each page.
- GitHub Pages serves the repository root of `main` as-is (`.nojekyll`).

Both languages are real pages linked with `hreflang`. On the first visit to `/`, a browser that prefers Turkish is sent to `/tr/`; the language switch and the theme toggle remember the visitor's choice in `localStorage`. There are no cookies, analytics or third-party requests.

## Develop

```bash
npm run build
python -m http.server 8080   # then open http://localhost:8080/
```

Edit files under `src/`, then rebuild. Do not edit the generated HTML by hand.

`npm run check` verifies local links, anchors, headings and image alt text. CI runs the build, fails if the committed HTML is out of date, and runs the check.

## Credits

Display font: [Space Grotesk](https://github.com/floriankarsten/space-grotesk), SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

© 2026 Demiralp Öztürk
