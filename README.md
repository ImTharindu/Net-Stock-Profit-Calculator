# Net Stock Profit Calculator

Small browser-based calculator that computes net profit for a stock trade in LKR after brokerage/tax fees.

This repository contains a single static HTML page plus a small JavaScript file and SCSS/CSS styles.

## Files

- `index.html` — Main page.
- `script.js` — Externalized JavaScript that contains the calculation logic and UI wiring.
- `styles.scss` — SCSS source (variables and styles).
- `styles.css` — Compiled CSS (provided so the page works immediately in the browser).

## How to run

Open `index.html` in your browser (double-click or use your editor):

```powershell
# from project root in PowerShell (Windows)
Start-Process .\index.html
```

The page should load and the calculator will run automatically.

## Edit styles (SCSS)

If you want to edit `styles.scss` and generate `styles.css` you can use Dart Sass.

Option A — if you have npm:

```powershell
# install sass globally (one-time)
npm install -g sass

# or add as a dev dependency to a project
# npm init -y
# npm install --save-dev sass

# then compile once:
sass styles.scss:styles.css

# or watch for changes (auto-compile):
sass --watch styles.scss:styles.css
```

Option B — download the Dart Sass executable for your platform: https://sass-lang.com/install

## Notes

- `styles.scss` is the source file. Browsers can't read SCSS directly — keep `styles.css` present (or compile it during your build step).
- I kept both `styles.scss` and `styles.css` so the page works out-of-the-box. If you'd prefer a build-only workflow I can add a `package.json` with an npm script to watch/compile SCSS and remove compiled CSS from source control.

## Next steps (optional)

- Add a minimal `package.json` and an npm script for `sass --watch`.
- Extract the calculator logic into a small module and add unit tests.
- Improve UI design or accessibility tweaks.

---

If you want any of the optional items implemented just tell me which one and I'll add it.

I just make this for fun and i need a cal to just get an idea how much gain i can get if i trade the stocks i know theres a what if cal in atrade but its sucks