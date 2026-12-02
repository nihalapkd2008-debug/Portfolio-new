# Premium Full-Stack Developer Portfolio

A single-page, responsive portfolio built with React and Vite. The visual direction is a light editorial system with an original CSS-rendered glass/orbital hero artwork, refined typography, translucent surfaces, and restrained motion.

## Run locally

```bash
npm install --legacy-peer-deps
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` — one-page site composition and interactive project-preview dialog
- `src/index.css` — design system, responsive layout, typography and visual effects
- `src/data/content.js` — verified profile, skills, project, education and contact content
- `public/videos/` — original website preview recordings
- `public/images/` — retained original image assets; the previous profile portrait is not displayed in this design

## Notes

- All sections are part of one continuous page. Navigation uses in-page anchors.
- QELVORA is presented as a completed core implementation; no live deployment is claimed.
- Other project previews use the supplied video files.
- The contact action uses email. No unconfigured contact form is presented as working.
- Google Fonts are loaded from Google Fonts at runtime; a network connection is needed for those web fonts.
