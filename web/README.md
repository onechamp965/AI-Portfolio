# AI Developer Portfolio

Portfolio site for planning and code-review work, with three browser-based project demos. The site and demos do not require API keys or paid services.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by the server (default: `http://localhost:3000`). Project demos are linked from the Projects section and are included from `public/portfolio-projects/`.

## Production build

```bash
npm run build
```

Vite writes a static site to `dist/`; the project demos are copied into `dist/portfolio-projects/`. The GitHub Pages workflow builds this folder before publishing it.
