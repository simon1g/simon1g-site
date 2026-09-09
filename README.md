# simon1g Personal Website

Personal portfolio and activity dashboard for simon1g — pixel art, photography, astrophotography, and real-time "now playing" status.

## Features

- Real-time activity (music/games) via PreMiD + Cloudflare Workers KV
- Galleries: pixel art, photography, astrophotography
- Games dashboard linking to external platforms
- Dark "deep maroon" theme with saved preference
- PL/EN language support (i18next)
- Optimized for performance: no layout shift, low KV usage, SEO-ready

## Tech Stack

- **Frontend:** React, Vite, Lucide Icons
- **Styling:** Vanilla CSS
- **Backend:** Cloudflare Pages Functions
- **Storage:** Cloudflare Workers KV
- **Hosting:** Cloudflare Pages

## Structure

- `src/components` — React components
- `src/styles` — CSS
- `public/` — static assets (pixel art, photos, games)
- `public/data` — JSON manifests/data
- `scripts/` — build scripts

## Development

```bash
npm install
npm run dev
```

To add new images (`public/pixelart`, `public/pics`, `public/astropics`), regenerate the manifest:

```bash
node scripts/generate-manifest.cjs
```

(Runs automatically before `npm run build`.)

## Deployment

Push to GitHub → connect repo in Cloudflare Pages → Framework: Vite, Build: `npm run build`, Output: `dist`.

## PreMiD "Now Listening"

1. Deploy a Cloudflare Worker to receive PreMiD POSTs
2. Store activity in KV
3. Expose a GET endpoint (e.g. `/activity`)
4. Point `src/components/PreMiD.jsx` at it

## Adding Content

- **Games:** edit `public/data/games.json`
- **Images:** drop into the relevant `public/` folder, then run the manifest script

---
Built by simon1g.
