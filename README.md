# NovelNest Documentation

The setup and user guide for NovelNest, built with React, Vite and Markdown. To read it without installing anything, open `offline/index.html` next to this folder.

## Prerequisites

- Node.js 20 or later

## Run

```bash
npm install
npm run dev
```

Open http://localhost:8080. The pages are Markdown files in `src/data`. The Prerequisites and License pages are in `src/pages/docs`.

## Build

```bash
npm run build
```

Upload `dist/` to any static host, and send unknown paths to `index.html`.
