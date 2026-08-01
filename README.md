# Anurag Dewangan — Portfolio

Single-page portfolio built with HTML, Tailwind CSS (compiled, not the CDN
build), and vanilla JS.

## Why this is different from the CDN version

The Tailwind CDN script (`cdn.tailwindcss.com`) compiles your CSS live in the
visitor's browser on every page load — that's what triggers the "should not
be used in production" console warning. This setup instead compiles a small,
static `dist/style.css` file ahead of time, so the deployed site is plain
HTML + CSS with no runtime dependency on Tailwind's CDN or any JS framework.

## Local setup

```bash
npm install       # installs the Tailwind CLI (dev dependency only)
npm run build     # compiles src/input.css -> dist/style.css (minified)
```

Open `index.html` directly in a browser to preview.

While editing, run this instead to auto-rebuild on save:

```bash
npm run dev
```

## Project structure

```
index.html                 the page itself
src/input.css               Tailwind directives + hand-written custom CSS
tailwind.config.js           theme tokens (colors, fonts)
dist/style.css               generated — do not edit directly
.github/workflows/deploy.yml GitHub Action: builds + deploys on every push
```

## Deploying to GitHub Pages

1. Push this folder to a GitHub repo.
2. In the repo, go to **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
3. Push to `main` — the included workflow (`.github/workflows/deploy.yml`)
   will install dependencies, run `npm run build`, and deploy the result
   automatically. You never need to commit `dist/style.css` yourself or
   run the build locally before pushing.

## Before you publish

- Replace both `your-username` placeholders in `index.html` with your real
  GitHub and LinkedIn URLs (they appear in the hero and the footer).
- Swap the three placeholder project cards for real ones as you ship things.
