# Portfolio SEO and navigation

`src/seoData.js` owns page titles, descriptions, canonical URLs and structured data for the 18 retained routes. `/projects` remains canonical and is labeled Portfolio in the interface. The canonical origin is `https://www.professorbone.com`.

`npm run build` runs Vite and then `scripts/inject-seo.mjs`. The latter writes route-specific HTML files with title, description, Open Graph, Twitter and JSON-LD metadata. These are metadata snapshots, not server-rendered page content. Existing Vercel rewrites are unchanged; production serving behavior must be checked only after a separately authorized deployment.

At runtime, `Seo.jsx` updates the existing head tags and removes duplicate matches. It replaces or removes the route JSON-LD script on navigation. This prevents default HTML metadata from competing with the active page's metadata.

`src/navigation.js` lists the eight core page identifiers and ten historical paper identifiers. The home identifier corresponds to `/`. `SiteLink` and the existing navigation handlers preserve modified clicks, middle clicks and real href destinations. The router tracks path and fragment changes, supports history navigation and focuses route headings or fragment targets. Same-page native anchors remain native links.

`public/sitemap.xml` retains all 18 destinations. The six standard pages and both system overviews were updated on December 7, 2026. Research-reader pages also received an external archive context note; their scientific content and downloadable originals were not revised. Last-modified dates describe webpage edits rather than automatic build dates.

Research metadata identifies Professor Bone Lab as independent research. Historical educational references inside preserved papers are explained by an archive context note; metadata does not repeat a university affiliation. Current education metadata lists the B.S. as Paused and makes no unearned credential claim.

The current sharing image remains the existing Professor Bone logo photograph. No new corporate identity, commercial company schema, service pricing, university sponsorship or OpenAI affiliation was introduced.

Validation:

```sh
npm run lint
npm run build
node scripts/validate-static.mjs
```

The optional `scripts/validate-browser.mjs` uses a separately available Playwright installation, with `PLAYWRIGHT_MODULE` if needed. Set `PREVIEW_URL` for a preview other than `http://127.0.0.1:4173` and `AXE_PATH` to an available axe-core JavaScript file to include automated WCAG checks. It writes local results and screenshots into ignored `review.local/`. No browser or audit package is added to the application dependencies.
