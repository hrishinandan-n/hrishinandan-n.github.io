# React Portfolio (JSON-Driven)

Responsive portfolio frontend built with React + Tailwind CSS.

## Stack

- React (functional components)
- Vite
- Tailwind CSS

## Data Source

Editable content is split by section in:

- `/Users/hrishinandanmacbook/Documents/New project/src/data/*.json`

Runtime aggregation entry:

- `/Users/hrishinandanmacbook/Documents/New project/src/data/index.js`

Schema reference (aggregate shape):

- `/Users/hrishinandanmacbook/Documents/New project/src/data/portfolioSchema.json`

## Contact Form (Apps Script + Google Sheet)

Form component:

- `/Users/hrishinandanmacbook/Documents/New project/src/sections/ContactSection.jsx`

Configure in `/Users/hrishinandanmacbook/Documents/New project/src/data/contactForm.json`:

- `appScriptUrl`
- `sheetId`

Submitted payload:

- `name`
- `email`
- `message`
- `sheetId`
- `source`
- `submittedAt`

## Current Sections

- Hero
- About
- Achievements
- Education
- Experience
- Services
- Projects
- Blogs
- Certifications
- Talks
- Contact
- Footer

## SEO + Performance Optimizations

- Added enriched SEO metadata (Open Graph, Twitter cards, robots, keywords, canonical)
- Added structured data (`application/ld+json`) for person profile discovery
- Added `public/robots.txt` and `public/site.webmanifest`
- Preloaded hero image for better LCP
- Centralized image optimization via:
  - lazy-loading
  - async decoding
  - fetch priority controls
  - explicit width/height to reduce CLS
- Added `content-visibility` for below-the-fold sections to reduce initial render cost
- Added reduced-motion handling for accessibility and paint efficiency
- Added skip-link and improved semantic heading support for better crawl/accessibility quality
- Hardened outbound links with `rel="noopener noreferrer"`

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Lighthouse Notes

- Run Lighthouse against `npm run preview` (production bundle), not `npm run dev`.
- Dev server disables or alters some browser optimizations (for HMR), which can trigger false negatives for:
  - back/forward cache
  - compression
  - render path timings
- Response compression (`gzip`/`brotli`) must be enabled by your deployment host/CDN.
