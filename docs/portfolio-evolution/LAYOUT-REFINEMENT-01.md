# Owner visual review: layout refinement 01

December 7, 2026. Local refinement of owner-reviewed commit `78e29f4b1a0d8a833979d2011c8e591ab15e4c89` on `feature/professional-portfolio-evolution`. Pending owner visual approval. No merge, push or deployment.

## Change

The owner superseded the earlier instruction to bring internal-page content higher. Primary cards now begin near the bottom of the laptop in the existing Professor Bone artwork.

`src/evolution.css` defines one responsive clearance, `--artwork-content-clearance`, at 85% of the artwork’s rendered size. Landscape uses the existing `--logo-size`; portrait follows the background’s existing full-viewport-width sizing. The artwork file, background size, position and appearance are unchanged.

Home uses this clearance as its top padding; About, Portfolio, Research, Education and Contact use it as the first content margin. Previous fixed desktop/tablet/mobile offsets are removed. Mobile spacing shrinks with the image width, without a fixed desktop-sized gap.

Historical paper pages share the same artwork. Their leading archive-context card follows the shared clearance, preserving the reader’s internal layout and existing gap below the context. Continuum and FreightMind retain their distinct video layouts. Their six desktop/tablet/mobile viewport captures are pixel-identical to the previous review captures.

Content, credentials, navigation, typography, card styling and palette remain unchanged from `78e29f4`. A scoped Git diff confirmed no component, content-data, SEO, router, background-style, public-asset or dependency changes. The only implementation change is the centralized spacing CSS; browser validation records and checks the resulting card placement.

## Measured first-card positions

All six main pages match at each viewport. Positions are measured from the top of the viewport on an initial page load:

| Viewport | First card top | Artwork width |
| --- | ---: | ---: |
| 1440 × 1000 | 860.2 px | 932 px |
| 820 × 1000 | 765.0 px | 820 px |
| 390 × 844 | 399.5 px | 390 px |

Cards start approximately at the laptop’s bottom edge, leaving the lettering, face, headphones and upper body substantially clear. Normal scrolling and direct fragment navigation still move the requested content into view; the background remains fixed, as before.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed; existing approximately 646 kB JavaScript chunk warning remains.
- `node scripts/validate-static.mjs`: passed all 18 route metadata/sitemap checks and historical/artwork preservation checks. Main unchanged; `.claude/launch.json` unchanged, untracked and excluded from the index.
- Production-build Chromium checks: 54 route/viewport checks across all 18 routes at desktop, tablet and mobile sizes.
- 48 artwork/card alignment observations, covering the six main pages and ten historical paper routes at all three sizes.
- 71 collected link targets checked; retained downloads resolve as PDF files.
- 36 axe-core WCAG A/AA and WCAG 2.1 AA audits: 0 reported violations.
- 11 interaction groups passed, including browser history, heading focus, anchor navigation and direct-fragment reload, new tabs/modifiers, keyboard menu/skip link/disclosure, video controls, reduced motion and credential/order checks.
- 0 runtime exceptions; no page-wide overflow or failed image loads.
- Visually inspected all six main pages at all three widths, the historical paper entry layout, and specialized-project applicability.
- `git diff --check`: passed.

The browser run began at 2026-12-07T18:03:31.906Z, against the local production preview. Checks used isolated headless Chromium 147.0.7727.15; Safari, Firefox, physical-device and assistive-technology sessions were not run. No production serving or deployment verification was attempted.

## Review materials

Screenshots and machine-readable results are local, ignored artifacts under `review.local/layout-refinement-01/`, separate from the earlier implementation screenshots:

- `six-pages-1440.jpg`: desktop overview of all six adjusted pages.
- `six-pages-820.jpg`: tablet overview.
- `six-pages-390.jpg`: mobile overview.
- `home-1440.png`, `home-390.png`: full-size initial-view screenshots.
- Individual route viewport and full-page PNGs retain the names used by the browser validator.
- `browser-results.json`: full validation results and measured artwork/card geometry.

To recreate the review preview:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

The browser validator accepts `--output=review.local/layout-refinement-01` to keep this review’s screenshots separate. Existing Playwright and temporary axe-core installations were reused; no dependency was added.

The owner should review the desktop and mobile overview images, then refresh the six pages locally. Publication remains subject to separate owner approval.
