# Craft Wiki (`https://craft.wiki/*`) Research & Route Map

## Source Summary
- **Origin:** `https://craft.wiki` (Astro + Starlight documentation site)
- **Total Routes Captured:** 293 (292 from `sitemap-0.xml` + `/edit/`)
- **Local Mount Prefix:** `/wiki` (`src/app/wiki/`)
- **Connected Menu & Links:**
  - `SiteNav.tsx` (desktop & mobile `"Wiki"` link -> `/wiki`)
  - `SiteFooter.tsx` (`"Wiki"` link -> `/wiki`)
  - `src/data/apps.ts` + `src/app/apps/[slug]/page.tsx` (17 `"Documentation"` links -> `/wiki/apps/<slug>/overview`)
  - Craft Wiki header `"ArtCraft"` CTA -> `/`

## Route Map (Source -> Local)
- `https://craft.wiki/` -> `/wiki` (`src/app/wiki/page.tsx`)
- `https://craft.wiki/edit/` -> `/wiki/edit` (`src/app/wiki/edit/page.tsx`)
- `https://craft.wiki/about/` -> `/wiki/about` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/contact/` -> `/wiki/contact` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/contribute/` -> `/wiki/contribute` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/privacy/` -> `/wiki/privacy` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/terms/` -> `/wiki/terms` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/apps/<app>/<page>/` (286 doc pages across 22 app/guide sections) -> `/wiki/apps/<app>/<page>` (`src/app/wiki/[...slug]/page.tsx`)
- `https://craft.wiki/admin/` (external Sveltia CMS OAuth editor) -> preserved outbound `https://craft.wiki/admin/`

## Assets
- **819 local files** under `public/sites/craft-wiki/`:
  - `fonts/` (20 `.woff2`/`.woff` variable & serif font files for `Archivo Variable`, `Inter Variable`, `Geist Mono Variable`, `Instrument Serif`)
  - `assets/apps/` (app icons & studio SVG)
  - `assets/uploads/` (app documentation screenshots & diagrams across all 22 app guides)
  - `favicon.*`

## Visual & Functional Verification
- **Screenshots:** `docs/design-references/craft-wiki/` (`home-desktop-settled-full.png` vs `local-wiki-home-1440-full.png`, `home-desktop-light-top.png` vs `local-wiki-home-light-1440.png`, `doc-photocraft-overview-1440.png` vs `local-wiki-photocraft-1440.png`, `doc-connect-ai-claude-desktop.png` vs `local-wiki-claude-desktop-1440.png`, `edit-page-1440.png` vs `local-wiki-edit-1440.png`, `home-mobile-390.png` vs `local-wiki-mobile-390.png`, `mobile-menu-open.png` vs `local-wiki-mobile-menu-390.png`).
- **Interactive Controls Verified:** ArtCraft `"Wiki"` nav -> `/wiki`, Dark/Light theme toggle (`wiki-theme`), live sidebar app filter (`#wiki-app-search`), nested guide groups, Expressive Code copy buttons, mobile sidebar drawer, and `ArtCraft` CTA returning to `/`.
