# Bug & Incident Registry

> Mandatory engineering bug tracker. Every discovered or user-reported defect, build/lint error, visual discrepancy, or runtime edge case MUST be logged here with its severity, root cause, fix, and verification evidence.
> **Rule:** Never delete resolved bugs—transition status to `RESOLVED` so engineering history stays auditable.

---

## Severity Definitions
- **P0 (Critical):** Crash, build broken, data loss, or completely unusable core flow.
- **P1 (High):** Broken route, major layout breakage, broken interactive feature, or failing CI check.
- **P2 (Medium):** Visual alignment drift, responsiveness polish issue, or non-critical asset issue.
- **P3 (Low):** Minor polish, cosmetic gap, or non-blocking warning/limitation.

---

## Open Bugs & Known Limitations

### BUG-2026-004 — Hero Canvas Omits Dev Tuner Overlay
- **Severity:** P3
- **Status:** `OPEN`
- **Area:** `src/components/sites/artcraft/HeroGalaxyCanvas.tsx`
- **Description:** The custom Three.js WebGL2 spiral galaxy renders the 6 spiral guide arms, animated comet pulses, tick marks, dashed construction circle, rounded cards, keep-out fade, hover readout, click ripples/punch, and scroll coupling, omitting only the source site's internal dev-only Tuner floating UI.
- **Workaround / Impact:** Core interactive spiral galaxy renders cleanly with zero runtime errors.
### BUG-2026-005 — `/beta` Form Has Client-Side Confirmation Only
- **Severity:** P3
- **Status:** `OPEN`
- **Area:** `src/app/beta/page.tsx`
- **Description:** Submitting the early-beta application form displays a local confirmation panel (`submitted` state) without persisting to a backend API or external endpoint.
- **Next Step:** Connect to a form submission route or external webhook if backend persistence is required.

### BUG-2026-006 — Next.js `metadataBase` Informational Build Warning
- **Severity:** P3
- **Status:** `OPEN`
- **Area:** `src/app/layout.tsx`
- **Description:** `next build` emits `metadataBase property in metadata export is not set for resolving social open graph or twitter images, using "http://localhost:3000"`.
- **Next Step:** Set `metadataBase: new URL(...)` once final deployment origin is configured.

### BUG-2026-012 — Turbopack `next build` PostCSS Worker IPC Failure on Node `v26.13.1` (Windows)
- **Severity:** P2
- **Status:** `OPEN`
- **Area:** Build tooling (`package.json` `build` script / Next.js 16.4.6 Turbopack on Node `v26.13.1`)
- **Description:** Running `next build` with default Turbopack on Windows + Node `v26.13.1` fails on `src/app/globals.css` (`evaluate_webpack_loader` / `creating new process - node process exited before we could connect to it with exit code: 0`).
- **Workaround / Impact:** `npx next build --webpack` compiles and statically generates all 342 routes (`/` + `/wiki/*`) with exit code `0`, and `next dev -p 3303` (Turbopack) serves all routes normally.
- **Next Step:** Re-test `next build` under Node 24 LTS (`engines.node: ">=24"`).

### BUG-2026-013 — Craft Wiki `/admin/` Visual Editor Link Remains External
- **Severity:** P3
- **Status:** `OPEN`
- **Area:** `src/data/wiki/pages/edit.json`
- **Description:** On `/wiki/edit`, the `"Open visual editor →"` button points to `https://craft.wiki/admin/` (Sveltia CMS OAuth editor requiring GitHub/Discord login), as live CMS authentication is out of scope for the static clone.
- **Workaround / Impact:** All 293 public Craft Wiki routes including `/wiki/edit` are cloned locally; only the OAuth CMS portal points upstream.

---

## Resolved Bugs

### BUG-2026-001 — Mobile Hero `ARTCRAFT` Wordmark Clipped on Right Edge (`390px`–`486px`)
- **Severity:** P1
- **Status:** `RESOLVED`
- **Discovered:** Visual QA screenshot inspection (`docs/design-references/getartcraft/local-mobile-hero-fixed.png`)
- **Reproduction:** Open `/` at mobile width (`390x844` / `486px` rendered width); the final `T` of `ARTCRAFT` clipped past the right viewport edge.
- **Root Cause:** `Wordmark` used fixed `17.8cqw` with `font-stretch: 125%` (`Archivo` wide variable axis), whose 8 uppercase letters exceeded `100cqw` inside `px-6` on narrow mobile containers.
- **Fix:** Updated default and page-level `fontSize` to `min(17.8cqw, 11.4vw)` in `src/components/sites/artcraft/Wordmark.tsx`, `src/app/page.tsx`, and `src/app/studio/page.tsx`, preserving exact `17.8cqw` on desktop while fitting inside mobile margins.
- **Verification:** `npm run check` (`exit 0`); Chrome DevTools MCP mobile screenshot (`docs/design-references/getartcraft/local-mobile-hero-v3.png`) confirmed all 8 letters centered with `clientW: 486, scrollW: 486` (`overflow: false`).

### BUG-2026-002 — React 19 `react-hooks/set-state-in-effect` ESLint Failures
- **Severity:** P1
- **Status:** `RESOLVED`
- **Discovered:** `npm run check` (`eslint`)
- **Affected Files:** `src/components/sites/artcraft/LauncherDownloadButton.tsx`, `src/components/sites/artcraft/SiteNav.tsx`
- **Root Cause:** Synchronous `setState` calls directly inside `useEffect` (`setPlatform`, `setIsDark`, `setOpenMenu`, `setMobileOpen`) violate React 19 ESLint rule `react-hooks/set-state-in-effect`.
- **Fix:** Deferred client-only UA/theme sync via microtask (`Promise.resolve().then(...)`) with active cancellation flag, and route-change menu collapse via `window.requestAnimationFrame` with cleanup.
- **Verification:** `npm run check` passed with 0 ESLint errors.

### BUG-2026-003 — Floating Section Wheel Contrast Over Dense Card Copy
- **Severity:** P2
- **Status:** `RESOLVED`
- **Discovered:** Visual QA inspection (`docs/design-references/getartcraft/local-desktop-principles.png`)
- **Affected Files:** `src/components/sites/artcraft/ScrollRuler.tsx`
- **Root Cause:** Radial backdrop behind the bottom-right floating Section Wheel used `72%` `--bg` mix opacity, allowing underlying section body text to bleed through muted section labels.
- **Fix:** Increased radial mask spread (`-inset-x-16 -inset-y-10`) and `--bg` opacity mix to `92%` with `10px` backdrop blur.
- **Verification:** `npm run check` (`exit 0`) and desktop visual inspection on `/apps/photocraft` (`local-desktop-photocraft.png`).

### BUG-2026-007 — Hero Galaxy Cards Teleported Backward/Forward on Mouseover
- **Severity:** P1
- **Status:** `RESOLVED`
- **Reported:** User observation ("animasi tidak sesuai dengan refrensi. Saat scrolldwon mouse, saat mouse over")
- **Affected Files:** `src/components/sites/artcraft/HeroGalaxyCanvas.tsx`, `src/app/page.tsx`
- **Root Cause:** `HeroGalaxyCanvas` multiplied accumulated `elapsed * holdSpeed` directly, causing all 40 spiral cards to jump abruptly backward along the spiral on hover (`holdSpeed` dropping `1 -> 0.08`) and jump forward on unhover; also lacked `PerspectiveCamera` Z-curve/cursor-warp vertex shader, cursor tug, chromatic flare trail, radial click ripples, local texture punch, spiral comet pulses, and app click navigation.
- **Fix:** Rewrote `HeroGalaxyCanvas.tsx` to integrate per-card phase offsets incrementally (`cardPhaseOffset[i] -= dG * ...` with `holdTau = 0.15s`, `restTau = 1.0s`), added `PerspectiveCamera(fov=30)` with subdivided `PlaneGeometry(1,1,8,8)` vertex bulge (`uCurve`, `uWarp`, `uMouse`), fragment Poisson-disk blur + dispersion + click punch (`uClick[4]`), spiral arm comet-pulse ribbon shader, and click-to-navigate on app cards.
- **Verification:** `npm run check` (`exit 0`) + Chrome DevTools MCP pointer-hover, scroll-scrub, and click verification on `http://localhost:3303/`.

### BUG-2026-008 — Scroll Down Rail & Section Wheel Did Not Match Reference Motion
- **Severity:** P1
- **Status:** `RESOLVED`
- **Reported:** User observation ("Saat scrolldwon mouse, saat mouse over")
- **Affected Files:** `src/components/sites/artcraft/ScrollRuler.tsx`, `src/components/sites/artcraft/LenisChoreoProvider.tsx`
- **Root Cause:** `ScrollRuler` rendered a static vertical list of section labels instead of the reference per-letter Bézier arc Section Wheel (bottom-right queue -> `-90deg` rail-riding vertical label -> top-right active/passed pile), lacked scroll-velocity tick-wave stretching and intro cascade, and `LenisChoreoProvider` overrode default `lerp: 0.1` inertia with a fixed `duration: 1.15`.
- **Fix:** Rewrote `ScrollRuler.tsx` with GSAP ticker-driven per-letter Bézier arc interpolation (`FLIP_ZONE = 200`, `DETACH_ZONE = 240`, `STAGGER = 0.16`, `ARC_PX = 28`), scroll-velocity tick wave (`VEL_RADIUS = 180`, `VEL_MAX = 0.6`), tick load cascade, ghost hover bar, and Lenis drag-scrubbing; restored `lerp: 0.1` + `document.fonts.ready` `ScrollTrigger.refresh()` in `LenisChoreoProvider.tsx`.
- **Verification:** `npm run check` (`exit 0`) + Chrome DevTools MCP scroll-sweep verification on `http://localhost:3303/`.

### BUG-2026-009 — Wordmark Intro Wipe & Hero-to-Header Letter Flight Mismatch
- **Severity:** P1
- **Status:** `RESOLVED`
- **Reported:** User observation with reference screenshots (`ARTCRAFT` wordmark animation + right-side sub-menu flight on scroll down)
- **Affected Files:** `src/components/sites/artcraft/heroWordmarkState.ts`, `src/components/sites/artcraft/Wordmark.tsx`, `src/components/sites/artcraft/ScrollRuler.tsx`, `src/components/sites/artcraft/LenisChoreoProvider.tsx`
- **Root Cause:** `Wordmark` used a generic upward fade instead of the reference `A`-blade glide + `clipPath` wipe reveal (`wordAt: 0.35s`, `wordDur: 0.85s`), and `ScrollRuler` rendered a separate `ARTCRAFT` label instead of flying the actual hero `.wm-letter` nodes along staggered Bézier arcs into the top-right sub-menu on scroll down.
- **Fix:** Added `heroWordmarkState.ts` registry, rebuilt `Wordmark.tsx` with the exact `A`-blade center-to-left glide + dynamic `clipPath: inset(...)` letter reveal, and updated `ScrollRuler.tsx` to morph `heroWordmark.els` from hero coordinates to the top-right sub-menu (`HERO_LEAD = 100`, `HERO_ZONE = 320`, interpolating `fontWeight` `750 -> 620` and `fontStretch` `125% -> 118%`).
- **Verification:** `npm run check` (`exit 0`) + Chrome DevTools MCP screenshot verification at `y = 0`, `002%` mid-flight scroll, and `076%`.

### BUG-2026-010 — Craft Wiki Hero Two-Column Layout Collapsed to Single Column
- **Severity:** P1
- **Status:** `RESOLVED`
- **Discovered:** Visual QA screenshot inspection (`docs/design-references/craft-wiki/local-wiki-home-1440-top.png`)
- **Affected Files:** `src/components/sites/craft-wiki/craft-wiki.css`
- **Root Cause:** A naive string replacement of `body{` while scoping `common.css` matched the suffix of `.wiki-hero-body{`, mutating it into `.wiki-hero-html[data-wiki-site="true"] body{` and breaking the `@container wiki-hero (width>=68rem)` 2-column grid.
- **Fix:** Replaced CSS selector scoping with boundary-safe regexes (`(?<![\w-])body\{`) so `.wiki-hero-body` stays intact.
- **Verification:** Playwright screenshot (`local-wiki-home-1440-top.png`) confirmed 2-column hero layout (`442px 580px`) matching `https://craft.wiki/`.

### BUG-2026-011 — Craft Wiki Right-Sidebar "On this page" TOC Shifted Off-Screen
- **Severity:** P1
- **Status:** `RESOLVED`
- **Discovered:** Visual QA screenshot inspection (`docs/design-references/craft-wiki/local-wiki-photocraft-top-1440.png`)
- **Affected Files:** `src/components/sites/craft-wiki/craft-wiki.css`
- **Root Cause:** Stripping `:where(.astro-a7po4psb)` from `.sl-container:where(.astro-a7po4psb)` caused `margin-inline: auto` to apply to `.right-sidebar-panel .sl-container` inside the full-width fixed `.right-sidebar`, pushing `"On this page"` to `x = 1768.5px` off-screen.
- **Fix:** Scoped the content container rule specifically to `.content-panel > .sl-container` and kept `.lg\:sl-flex` `flex-direction: row`.
- **Verification:** Playwright screenshot (`local-wiki-photocraft-1440.png`, `local-wiki-claude-desktop-1440.png`) confirmed `"On this page"` aligned cleanly in the right column (`x = 1168..1440`).
