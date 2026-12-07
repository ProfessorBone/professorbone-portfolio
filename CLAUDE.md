# Repository guidance

This is the personal Professor Bone portfolio: React 19, Vite 8, a custom client router and plain CSS. Preserve its artwork, navy/cyan identity and CB-radio contact motif.

## Commands

- `npm run dev`: local Vite preview
- `npm run lint`: ESLint
- `npm run build`: Vite plus route-specific SEO injection
- `npm run preview`: serve the production build locally
- `node scripts/validate-static.mjs`: verify built metadata, route parity and the December 7 preservation boundary
- Browser validation: see `SEO.md` and `docs/portfolio-evolution/IMPLEMENTATION-REPORT.md`

## Current architecture

`src/navigation.js` declares eight core page identifiers and ten paper identifiers. `/projects` is labeled Portfolio. `App.jsx` handles path and fragment navigation, history and focus. All pages share Nav and Footer, including `/continuum` and `/freightmind`.

The historical paper components in `src/components/papers/` are preserved artifacts. The research overview, archive navigation and current affiliation context are in `Research.jsx`; metadata is in `src/seoData.js`. `src/data/research.js` supplies the archive index. The curated portfolio is in `Projects.jsx`. `src/data/projects.js` retains older design metadata.

The original styles remain in `index.css`, `App.css`, `nav.css`, `frosted-pages.css`, `research.css` and paper styles. `evolution.css` adds focused content spacing, accessibility and responsive refinements. It is loaded last from `main.jsx` so its refinements follow the page styles. `ProjectVideo.jsx` handles reduced-motion preference and explicit playback controls.

## December 7, 2026 local review boundary

See `docs/portfolio-evolution/IMPLEMENTATION-REPORT.md` for the baseline, editorial decisions and unresolved facts. Preserve `.claude/launch.json` untouched, untracked and uncommitted. Do not merge main, push, deploy, change production settings, modify Newark AI's site or revise historical research without separate owner authorization.
