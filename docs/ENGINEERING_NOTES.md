# Engineering & Developer Notes

> Living technical documentation for architecture decisions (ADRs), component ownership, runtime invariants, and operational standards.
> **Policy:** Every code change affecting architecture, dependencies, runtime config, or UI behavior MUST update this document before completion (see `AGENTS.md`).

---

## 1. Runtime & Local Development Standards

- **Mandatory Default Dev Port:** `3303` (`http://localhost:3303`)
  - Enforced in `package.json`: `"dev": "next dev -p 3303"` and `"start": "next start -p 3303"`.
  - Never alter the default dev port without updating `package.json`, `AGENTS.md`, and this file together.
- **Verification Gate:** Every code change MUST pass `npm run check` (`eslint`, `tsc --noEmit`, `next build`).

---

## 2. Architecture Decision Records (ADRs)

### ADR-001 — Data-Driven Route Consolidation for 17 Crafting Apps & Editorial Articles
- **Context:** `https://getartcraft.com/*` exposes 17 individual app pages (`/apps/<slug>`), 8 FAQ pages (`/faq/<slug>`), 3 tutorials (`/tutorials/<slug>`), and 2 news posts (`/news/<slug>`).
- **Decision:** Extract structured content verbatim into typed modules (`src/data/apps.ts`, `src/data/articles.ts`) and serve via Next.js App Router dynamic routes with `generateStaticParams()`.
- **Consequences:** All 49 routes pre-render as static HTML (`○` / `●`) during `next build` with zero runtime CMS dependencies.

### ADR-002 — WebGL2 Spiral Galaxy Hero & GSAP/Lenis Choreography
- **Context:** The reference landing hero (`/`, `/studio`) uses a rotating 6-arm Archimedean spiral canvas (`PerspectiveCamera`, vertex bulge toward cursor, Poisson blur, chromatic dispersion flare trail, radial click ripples, local click punch, and spiral comet pulses), paired with Lenis smooth scroll (`lerp: 0.1`) and GSAP `ScrollTrigger` section reveals (`[data-choreo]`, `[data-draw-rule]`, `[data-draw-tick]`, `[data-draw-eyebrow]`, `[data-reveal]`), plus the right-edge velocity-reactive `ScrollRuler` and per-letter Bézier-arc Section Wheel.
- **Decision:** Implement `HeroGalaxyCanvas.tsx` with incremental per-card phase braking (`cardPhaseOffset` so cards brake in place without teleporting on hover), `LenisChoreoProvider.tsx` (`lerp: 0.1`, `autoRaf: false` via `gsap.ticker`, `ScrollTrigger.refresh()` after `document.fonts.ready`), and `ScrollRuler.tsx` (per-letter Bézier arc transitions between bottom queue, `-90deg` vertical rail rider, and top-right active heading).
- **Invariants:**
  - Never multiply accumulated `elapsed` time by a dynamic hover speed factor in `HeroGalaxyCanvas.tsx`; always integrate phase increments (`cardPhaseOffset`).
  - `LenisChoreoProvider` kills all `ScrollTrigger` instances and reverts `gsap.matchMedia()` cleanly on route change (`pathname`) and unmount.
  - `HeroGalaxyCanvas` disposes Three.js geometries, materials, textures, and `WebGLRenderer` on unmount to prevent GPU context leaks.
  - Reduced-motion preference (`prefers-reduced-motion: reduce`) disables Lenis and scroll/intro animations while preserving content visibility.
### ADR-003 — Design Tokens & Theme Transition System
- **Context:** Source uses paper-warm light theme (`#f2f1ee`) and deep charcoal dark theme (`#121316`) with `@property` registered CSS custom properties (`globals.css`) and `Archivo` (`wdth` axis `118%`/`125%`), `Instrument Serif`, `Inter`, and `Geist Mono`.
- **Decision:** Register all color variables via Tailwind v4 `@theme inline` and `@property` in `src/app/globals.css`; load all four Google font families via `next/font/google` in `src/app/layout.tsx`; persist user theme choice in `localStorage` (`data-theme` on `<html>`) with `html.theme-anim` smooth transitions.

### ADR-004 — Scoped Craft Wiki (`https://craft.wiki/*`) Sub-Site Mount at `/wiki/*`
- **Context:** `https://craft.wiki/*` is a 293-page Astro/Starlight documentation site with its own header, left collapsible sidebar, right "On this page" TOC, Expressive Code blocks, and independent `wiki-theme` dark/light state, which must coexist with the existing ArtCraft site and connect from the `"Wiki"` navigation/footer links and 17 app documentation buttons.
- **Decision:**
  - Mount all 293 Craft Wiki routes under `/wiki` (`src/app/wiki/page.tsx`, `src/app/wiki/edit/page.tsx`, `src/app/wiki/[...slug]/page.tsx`) backed by pre-parsed JSON modules in `src/data/wiki/` (`manifest.json`, `sidebar.json`, `pages/*.json`) and `src/lib/wiki.ts`.
  - Isolate shell chrome via `ArtcraftShell.tsx` (suppressing `SiteNav`, `SiteFooter`, `ScrollRuler`, and `LenisChoreoProvider` on `/wiki*`) and `WikiHtmlScope.tsx` (attaching `data-wiki-site="true"` and restoring ArtCraft's `theme` on unmount).
  - Scope all Starlight & Expressive Code rules in `src/components/sites/craft-wiki/craft-wiki.css` under `html[data-wiki-site="true"]` and `.wiki-shell` so ArtCraft styles never bleed into Craft Wiki and Craft Wiki styles never bleed back into ArtCraft.
- **Invariants:**
  - Never use bare unguarded `.replace("body{", ...)` when transforming CSS (it mutates `.wiki-hero-body{`); use boundary-safe regexes and scope `.content-panel > .sl-container` separately from `.right-sidebar-panel .sl-container`.
  - Track `hasEnteredWiki` in `WikiLayout.tsx` so navigating between `/wiki/*` pages sets `data-wiki-motion="navigation"` instead of replaying the 1s sidebar/header entrance fade.

---

## 3. Codebase Ownership Map

| Area | Path | Responsibility |
|---|---|---|
| Global Shell & Fonts | `src/app/layout.tsx`, `src/app/globals.css`, `src/components/sites/artcraft/ArtcraftShell.tsx` | Fonts, metadata, theme tokens, route-aware `SiteNav`, `SiteFooter`, `ScrollRuler` |
| Shared Site Components | `src/components/sites/artcraft/*` | `HeroGalaxyCanvas`, `Wordmark`, `LenisChoreoProvider`, `ScrollRuler`, `SectionFrame`, `AppCard`, `PrinciplesSection`, `LauncherDownloadButton`, `ShareRow`, `Icons` |
| Craft Wiki Components | `src/components/sites/craft-wiki/*` | `WikiHtmlScope`, `WikiLayout`, `WikiHeader`, `WikiSidebar`, `WikiToc`, `WikiBody`, `WikiFooter`, `craft-wiki.css` |
| Domain Data | `src/data/apps.ts`, `src/data/articles.ts`, `src/data/wiki/*` | Typed catalogs for 17 Crafting Apps, FAQ/Tutorial/News articles, and 293 Craft Wiki pages |
| App Routes | `src/app/**/page.tsx`, `src/app/wiki/**` | Home, Studio, Pricing, Download, Linux, Apps (+17 dynamic), FAQ/Tutorials/News (+dynamic), Press Kit, Support, Beta, Campaigns, Wiki (+293 static routes) |
| Public Assets | `public/`, `public/sites/craft-wiki/` | 165 ArtCraft media assets + 819 Craft Wiki images, icons, and fonts |

---

## 4. Known Runtime Notes & Caveats

- `next build` logs an informational warning about missing `metadataBase` when resolving relative OpenGraph image URLs (`/images/og-image.png`), falling back to `http://localhost:3000`. Non-blocking; set `metadataBase` in `src/app/layout.tsx` once a production deployment domain is finalized.
- `Wordmark.tsx` uses `fontSize="min(17.8cqw, 11.4vw)"` so the wide-stretched `Archivo` (`125%`) glyph string `ARTCRAFT` stays centered without right-edge clipping on narrow mobile viewports (`390px`–`486px`) while preserving exact `17.8cqw` sizing on desktop (`1440px`).
- **Node `v26.13.1` + Turbopack `next build` Caveat:** On Windows with Node `v26.13.1`, `next build` (Turbopack default) fails during `evaluate_webpack_loader` PostCSS child-process IPC (`creating new process - node process exited before we could connect to it with exit code: 0`, logged as `BUG-2026-012`), whereas `npx next build --webpack` and `next dev -p 3303` (Turbopack) both run cleanly (`342/342` static pages built).
