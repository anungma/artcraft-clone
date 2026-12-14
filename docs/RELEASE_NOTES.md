# Release Notes

> Structured engineering and product release notes for every milestone and release.
> Maintained alongside `CHANGELOG.md` and `docs/BUGS.md` under the repository's mandatory documentation governance.

---

## [Unreleased] — ArtCraft Full-Site Clone & Engineering Standards

### Highlights
- **Complete 293-Route Craft Wiki Clone (`https://craft.wiki/*` -> `/wiki/*`):**
  - Cloned all 293 Craft Wiki routes (`/wiki`, `/wiki/edit`, `/wiki/about`, `/wiki/contact`, `/wiki/contribute`, `/wiki/privacy`, `/wiki/terms`, and 286 guide pages across 22 app/guide sections) into `src/app/wiki/` backed by `src/data/wiki/` and 819 local assets under `public/sites/craft-wiki/`.
  - Wired ArtCraft's `"Wiki"` menu items (`SiteNav`, `SiteFooter`) and all 17 `"Documentation"` buttons (`src/data/apps.ts`, `src/app/apps/[slug]/page.tsx`) directly to `/wiki` and `/wiki/apps/<slug>/overview`.
  - Isolated Craft Wiki's Starlight shell, scoped CSS, Expressive Code copy buttons, sidebar live search, scroll-spy TOC, and independent `wiki-theme` dark/light switcher via `ArtcraftShell` and `WikiHtmlScope`.
- **Complete 46-Page Site Clone (`https://getartcraft.com/*`):**
  - Rebuilt all 49 static/SSG routes in Next.js 16 App Router (`/` home, `/apps`, 17 `/apps/[slug]` pages, `/studio`, `/pricing`, `/download`, `/linux`, `/support`, `/press-kit`, `/beta`, `/faq` + 8 articles, `/tutorials` + 3 guides, `/news` + 2 posts, `/seedance-2`, `/seedance2-5`, `/minimax-h3`, `/creators/jboogxcreative`).
  - Downloaded 165 source assets (app icons, app screenshots, studio WebM feature loops, creator & video thumbnails, SVG wordmark glyph, OG image) into `public/`.
- **Interactive Visual & Motion Fidelity:**
  - Custom Three.js WebGL2 6-arm Archimedean spiral galaxy hero (`HeroGalaxyCanvas.tsx`) with keep-out pocket, hover label, and scroll coupling.
  - Lenis smooth scroll + GSAP `ScrollTrigger` choreography (`LenisChoreoProvider.tsx`) and right-edge `ScrollRuler` with rolling `.ruler-digits` readout and floating Section Wheel.
  - Light/dark theme system (`Archivo` wide variable font, `Instrument Serif`, `Inter`, `Geist Mono`).
- **Software-House Engineering Governance & Runtime Standardization:**
  - Standardized default local development server port to **`3303`** (`npm run dev` $\rightarrow$ `http://localhost:3303`, `npm run start` $\rightarrow$ `http://localhost:3303`).
  - Established mandatory documentation gates in `AGENTS.md` covering `docs/ENGINEERING_NOTES.md`, `docs/BUGS.md`, `docs/RELEASE_NOTES.md`, and `CHANGELOG.md`.

### Bug Fixes Included
- **BUG-2026-010 / BUG-2026-011:** Fixed Craft Wiki 2-column hero container rule and right-sidebar `"On this page"` TOC alignment.
- **BUG-2026-007:** Fixed hero spiral card teleportation on mouseover and added full WebGL2 vertex warp, cursor tug, dispersion flare trail, click ripples/punch, and spiral comet pulses.
- **BUG-2026-009:** Rebuilt `Wordmark` with the `A`-blade `clipPath` wipe reveal and connected `heroWordmark` to `ScrollRuler` so the hero `ARTCRAFT` letters fly along Bézier arcs into the top-right sub-menu on scroll down.
- **BUG-2026-008:** Added velocity-reactive ruler tick wave, per-letter Bézier-arc Section Wheel transitions on scroll down, and `lerp: 0.1` Lenis inertia.
- **BUG-2026-001:** Fixed right-edge `ARTCRAFT` wordmark clipping on narrow mobile viewports (`390px`–`486px`) via `min(17.8cqw, 11.4vw)`.
- **BUG-2026-002:** Fixed React 19 `react-hooks/set-state-in-effect` ESLint errors in `LauncherDownloadButton` and `SiteNav`.
- **BUG-2026-003:** Improved radial backdrop contrast behind the floating Section Wheel in `ScrollRuler`.
### Known Gaps / Open Items
- See `docs/BUGS.md` (`BUG-2026-004`, `BUG-2026-005`, `BUG-2026-006`, `BUG-2026-012`, `BUG-2026-013`).
