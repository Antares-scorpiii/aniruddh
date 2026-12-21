# Antares

My personal site. Built with React (no build step), content-first architecture, and a deliberately simple stack.

**Live:** [Visit the Site](https://aniruddh-blush.vercel.app/)

---

## What it is

A personal site covering projects, experience, future ideas, and a few things from off-screen. Antares is the name I use on GitHub, dev.to and Hugging Face.

## Stack

- React 18 loaded via CDN (no bundler, no node_modules)
- Babel standalone for JSX transpilation in the browser
- Plain CSS, no framework
- All content lives in `content.js` — change what's on the site without touching layout code

## Structure

```
index.html       entry point, loads scripts in order
content.js       all site content as a JS object (LEDGER_CONTENT)
components.jsx   shared UI components
pages.jsx        page-level layouts
future.jsx       the future projects section
app.jsx          routing and root render
styles.css       all styles
data/now.json    current books and chess stats, written by scripts/sync.mjs
scripts/         weekly sync from Hardcover and Lichess (GitHub Actions), plus its test
```

Built by Aniruddh Singh
