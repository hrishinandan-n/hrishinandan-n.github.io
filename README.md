# React Portfolio (JSON-Driven)

A fully responsive frontend-only portfolio website built with React and Tailwind CSS, now using a dark visual theme.

## Stack

- React (functional components)
- Vite
- Tailwind CSS

## Data-Driven Architecture

All editable content is stored in one file:

- `/Users/hrishinandanmacbook/Documents/New project/src/data/portfolioData.json`

Schema reference:

- `/Users/hrishinandanmacbook/Documents/New project/src/data/portfolioSchema.json`

## Contact Form (Apps Script + Sheet)

The contact form is in:

- `/Users/hrishinandanmacbook/Documents/New project/src/sections/ContactSection.jsx`

Configure these fields in:

- `/Users/hrishinandanmacbook/Documents/New project/src/data/portfolioData.json` under `contactForm`

Required keys:

- `appScriptUrl`: your deployed Google Apps Script Web App URL
- `sheetId`: your target Google Sheet ID

The form submits:

- `name`
- `email`
- `message`
- `sheetId`
- `source`
- `submittedAt`

## Card Variants Implemented

1. Flip Cards
- Used in Services and Certifications
- File: `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/FlipCard.jsx`

2. Carousel Cards
- Used in Projects, Blogs, and Podcasts
- Files:
  - `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/CarouselTrack.jsx`
  - `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/CarouselCard.jsx`

3. Grid Elevation Cards
- Used in Achievements and Education
- File: `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/ElevationCard.jsx`

4. Timeline Cards
- Used in Experience and Talks
- File: `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/TimelineCard.jsx`

5. Image Overlay Cards
- Used for highlighted Projects and Blogs
- File: `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/OverlayCard.jsx`

6. Glassmorphism Cards
- Used in About and Contact
- File: `/Users/hrishinandanmacbook/Documents/New project/src/components/cards/GlassCard.jsx`

## Sections Included

- Hero
- About
- Achievements
- Services
- Projects
- Blogs
- Education
- Experience
- Certifications
- Talks
- Podcasts
- Contact
- Footer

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
