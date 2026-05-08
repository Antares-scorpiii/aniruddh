# The Ledger

My personal site. Built with React (no build step), content-first architecture, and a deliberately simple stack.

**Live:** [Visit the Site](https://aniruddh-blush.vercel.app/)

---

## What it is

A personal site covering projects, experience, future ideas, and a few things from off-screen. The name comes from the idea of keeping an honest record — work done, lessons learned, what's next.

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
```

Built by Aniruddh Singh
