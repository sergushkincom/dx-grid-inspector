# dx-grid-inspector

Design-token inspector. The demo is a static Vite site. The npm package (`npm run build:lib`) is separate and is not what Pages serves.

## Hosting

Cloudflare Pages at https://dx-grid-inspector.pages.dev. Static only.

- Build command: `npm run build`
- Output directory: `dist`
- `NODE_VERSION=22` on the Pages project

https://dx-grid-inspector.vercel.app stays up for now. No server code: no `functions/` directory, no `_worker.js`, no API routes.
