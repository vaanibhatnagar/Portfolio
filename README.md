# Vaani Bhatnagar · portfolio

A journal on a desk. The home page writes my name, pulls back to the open spread, and tapes my work onto the right page. Work is organized with bookmarks, and case studies turn their pages as you scroll.

React 19 + TypeScript, bundled with esbuild. It builds to static files you can host anywhere.

## Look at it without installing anything

Open `preview/index.html` by double-clicking it. It's a prebuilt copy of the site, so no npm, no server.
(Fonts load from Google, so be online.) Claude rebuilds `preview/` whenever the site changes.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173, rebuilds on save
npm run build      # static site in dist/
npm run typecheck  # optional
```

Deploy by uploading `dist/` to Netlify, Vercel, GitHub Pages or any static host. Routes use `#/…`, so no server setup is needed.

## Where things live

| File | What it holds |
|---|---|
| `src/content.ts` | **Every word on the site.** Home, work sections, projects, case studies, about, say hi. |
| `src/sketches.ts` | Line-drawn stand-in visuals. Replace them with real images. |
| `src/App.tsx` | The scene: camera, journal, home hero, bookmark navigation, page turns. |
| `src/components/Blocks.tsx` | How each kind of content (scrap, post-it, note, card…) is drawn. |
| `src/styles.css` | Type, colors, paper, tape, bookmarks. |
| `public/desk-bg.jpg` | The desk collage behind the journal. |

## Editing text

In `content.ts`, any text can use:

- `==text==` yellow highlighter
- `**text**` bold, `*text*` italic
- `[[text]]` a to-do. It shows on the page as grey handwriting so gaps are obvious. **Search for `[[` to find every one.**
- `{{text}}` a small label, like "recreated"

Each case study is a list of spreads, and each spread has a left page `L` and a right page `R`. A page has a `flow` (text from the top down) and `abs` (scraps, post-its and notes placed by x/y in px; a page is 604 × 772 inside its border). Add a spread and the page turns pick it up automatically.

## Before it goes live

- [ ] Fill every `[[…]]` (roles, older project descriptions, Pawfect Match reframe, Brailler and Empower outcomes, contact links).
- [ ] Swap sketches for real screens and photos. Optum screens stay recreations with fictional data.
- [ ] Confirm the $15M basis. Every mention says "internal figure".
- [ ] Higher-resolution desk image (the current one is 599 px wide), and its license if it's stock.
- [ ] Permission or blurring for any colleague names or quotes (Failure Panels).
- [ ] Mobile layout (desktop only for now; the scene scales down but isn't designed for phones).

## Built in

- Scroll drives the home hero and the page turns. Nothing else hijacks scrolling.
- Keyboard: every scrap, bookmark and card is a real link or button with a visible focus ring. Esc closes the 30-second sticky.
- Reduced motion: the name appears written, the camera starts settled, and pages switch without the turn animation.
