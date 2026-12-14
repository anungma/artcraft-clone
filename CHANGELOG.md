# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Full 293-route static clone of `https://craft.wiki/*` mounted under `/wiki` (`/wiki`, `/wiki/edit`, and 291 `/wiki/[...slug]` routes across all 22 Craft App & AI guide sections, plus `/wiki/about`, `/wiki/contact`, `/wiki/contribute`, `/wiki/privacy`, `/wiki/terms`) with 819 local images, SVG icons, and variable font files in `public/sites/craft-wiki/`.
- Scoped Craft Wiki shell & components (`WikiHtmlScope`, `WikiLayout`, `WikiHeader`, `WikiSidebar`, `WikiToc`, `WikiBody`, `WikiFooter`, `craft-wiki.css`) featuring live `#wiki-app-search` filtering, auto-expanding guide trees, dark/light `wiki-theme` toggle, Expressive Code copy buttons, scroll-spy "On this page" TOC, and mobile sidebar/TOC drawers.
- `ArtcraftShell` route-isolation wrapper so `/wiki/*` renders Craft Wiki's native Starlight chrome without ArtCraft's navbar, footer, Lenis, or `ScrollRuler`.
- Complete static/SSG clone of `https://getartcraft.com/*` across 49 Next.js App Router paths (`/`, `/apps`, 17 `/apps/[slug]` pages, `/studio`, `/pricing`, `/download`, `/linux`, `/faq`, `/tutorials`, `/news`, `/press-kit`, `/support`, `/beta`, `/seedance-2`, `/seedance2-5`, `/minimax-h3`, `/creators/jboogxcreative`) with 165 local media assets in `public/`.
- Interactive Three.js WebGL2 spiral galaxy hero (`HeroGalaxyCanvas`), GSAP + Lenis scroll choreography (`LenisChoreoProvider`), right-edge `ScrollRuler` with rolling percentage readout and floating Section Wheel, and light/dark theme switcher.
- Strict software-house engineering documentation governance in `AGENTS.md` backed by `docs/ENGINEERING_NOTES.md`, `docs/BUGS.md`, and `docs/RELEASE_NOTES.md`.

### Changed
- Connected `"Wiki"` navigation links in `SiteNav` (desktop & mobile) and `SiteFooter`, plus all 17 `"Documentation"` links in `src/data/apps.ts` and `src/app/apps/[slug]/page.tsx`, to internal `/wiki` routes.
- Configured `npm run dev` and `npm run start` default port to `3303` (`http://localhost:3303`) in `package.json`.

### Fixed
- Fixed Craft Wiki hero 2-column grid layout caused by CSS `body{` substring matching `.wiki-hero-body{` (`BUG-2026-010`) and fixed `"On this page"` TOC off-screen centering via `.content-panel > .sl-container` scoping (`BUG-2026-011`).
- Rebuilt hero WebGL2 spiral galaxy hover/scroll physics (`HeroGalaxyCanvas`) to brake smoothly in place on mouseover without teleporting, plus vertex cursor-warp, chromatic flare trail, radial click ripples, local click punches, spiral guide-line comet pulses, and app card click navigation (`BUG-2026-007`).
- Rebuilt `Wordmark` intro animation with the exact `A`-blade glide and dynamic `clipPath` wipe reveal, and connected `heroWordmark` to `ScrollRuler` so the hero `ARTCRAFT` letters fly along staggered Bézier arcs to the top-right sub-menu on scroll down (`BUG-2026-009`).
- Rebuilt `ScrollRuler` with velocity-reactive tick wave, load cascade, and per-letter Bézier-arc Section Wheel (`queue -> -90deg rail rider -> top-right stack`), and aligned `LenisChoreoProvider` to `lerp: 0.1` (`BUG-2026-008`).
- Resolved mobile `ARTCRAFT` wordmark horizontal clipping at `390px`–`486px` viewports (`BUG-2026-001`).
- Resolved React 19 `react-hooks/set-state-in-effect` lint violations in `LauncherDownloadButton` and `SiteNav` (`BUG-2026-002`).
- Improved Section Wheel radial backdrop contrast in `ScrollRuler` (`BUG-2026-003`).
## [0.6.2] - 2026-11-25

### Security
- Update Next.js to 16.4.6 and React to 19.3.1, along with the other dependencies, clearing every open `npm audit` and Dependabot advisory, including remote code execution in `next/og`.

### Added
- The README's Star History chart now refreshes daily, in light and dark versions.
- Monthly grouped Dependabot updates for npm packages and GitHub Actions.

### Fixed
- The Docker app container now reports healthy. Its healthcheck used `wget`, which the slim Node image doesn't include.
- The README token badge is counted in CI, so it reflects the current default branch instead of a stale hosted count.

### Removed
- An unused Copilot setup file left over from the earlier multi-platform support.

## [0.6.1] - 2026-10-05

### Changed
- Generalize cloning guidance: treat each observation as a sample of a rule found by varying width, height, input, and state; use the source's actual files; and build shared components from every observed state.

## [0.6.0] - 2026-10-05

### Changed
- Simplify the shared website-cloning workflow, improve responsive and motion guidance, and align the project documentation.

## [0.5.1] - 2026-09-26

### Changed
- Recommend Claude Code with Opus 5.5 in the README
- Refreshed the static Star History chart through September 2026
- Removed a redundant note about editing the canonical skill from the README

### Security
- Update Next.js and eslint-config-next to 16.3.5 with exact version pins, and refresh vulnerable transitive dependencies. Thanks to @atahan150 for the report in [#117](https://github.com/JCodesMore/ai-website-cloner-template/issues/117) and proposed fix in [#118](https://github.com/JCodesMore/ai-website-cloner-template/pull/118).

## [0.5.0] - 2026-09-17

### Added
- Repository ranking badges in the README

### Changed
- Simplified Quick Start with a copyable agent setup prompt, a template button, and one cloning command example
- Consolidated Claude Code, Codex, Cursor, and OpenCode support around one canonical Agent Skill in `.agents/skills/clone-website/`
- Reduced the Claude Code integration to a thin command bridge that forwards arguments to the canonical skill without creating a duplicate skill in other agents
- Moved the website inspection guide into the canonical skill's on-demand references

### Removed
- Expired sponsor integrations
- Japanese and Simplified Chinese READMEs; the English README is the single maintained entry point
- Redundant workflow diagrams from the READMEs
- Generated skill and instruction copies for unsupported or redundant agent platforms
- The agent-rule and skill synchronization scripts and their generated-file CI gate

## [0.4.0] - 2026-08-10

### Added
- Docker workflows for local development and multi-stage production builds
- Kiro support through a generated workspace `/clone-website` skill
- Complete generated workspace skills for Cline and Roo Code, including a Roo slash-command bridge
- Simplified Chinese and Japanese READMEs with the same onboarding and workflow guidance as the English documentation
- Contributor and security policies, including a private vulnerability-reporting path
- CI enforcement that generated agent rules and skills remain synchronized with their source files
- Compact pipeline diagrams and a static Star History chart in every README

### Changed
- Raised the project Node.js baseline to 24 across local development, CI, Docker, and contributor-facing documentation
- Refreshed Next.js to 16.3, React to 19.2.4, and related dependencies
- Updated `/clone-website` so later runs preserve existing pages and isolate routes, research, components, assets, and downloaders for each target
- Improved multi-origin and query/fragment planning with collision-resistant output namespaces and explicit route verification
- Redesigned README onboarding around the template workflow, Opus 5 recommendation, supported platforms, and community links
- Hardened the rule and skill generators for current platform schemas and deterministic output

### Fixed
- Gemini CLI command validation by adding the required name and flattening the prompt schema
- Cline and Roo Code invocation, frontmatter, and argument handling
- Next.js documentation resolution in generated agent rules
- Vulnerable framework dependencies and generated-file consistency checks

### Removed
- Aider from the officially supported-platform list because its current capabilities cannot run the complete browser and subagent workflow reliably; `.aider.conf.yml` remains available for loading general project context

### Security
- Documented responsible vulnerability disclosure through GitHub private vulnerability reporting
- Updated vulnerable dependencies to patched releases

## [0.3.1] - 2026-03-29

### Fixed
- `sync-agent-rules.sh` failing to resolve `@file` imports on Windows due to CRLF line endings — platform instruction files now correctly inline the Inspection Guide content

## [0.3.0] - 2026-03-29

### Added
- Multi-URL support for `/clone-website` — clone multiple sites in a single command with parallel processing and isolated output
- CI quality gates via GitHub Actions — automated lint, typecheck, and build on every push and PR
- `npm run typecheck` and `npm run check` scripts for local quality validation
- `.gitattributes` for cross-platform line ending normalization
- `.nvmrc` to pin Node.js 20 for contributor consistency

### Changed
- Streamlined PR template — removed redundant checklist items and screenshots section
- Improved project description and README — clearer use cases, limitations, and modern wording
- Refined documentation and agent rules across all platforms for clarity and consistency
- Fixed CRLF handling in `sync-skills.mjs` for reliable Windows operation

### Removed
- Outdated use case from README documentation

## [0.2.0] - 2026-03-28

### Added
- Multi-platform AI agent support: Claude Code, Codex CLI, OpenCode, GitHub Copilot, Cursor, Windsurf, Gemini CLI, Cline/Roo Code, Continue, Amazon Q, Augment Code, Aider
- Platform-specific instruction files and `/clone-website` skill for each supported agent
- `scripts/sync-agent-rules.sh` to regenerate platform instruction files from AGENTS.md
- `scripts/sync-skills.mjs` to regenerate `/clone-website` skill across all platforms
- GEMINI.md for Gemini CLI configuration
- Supported Platforms table in README
- "Updating for Other Platforms" documentation section in README

### Changed
- README now describes the project as multi-agent (Claude Code recommended, not required)
- AGENTS.md updated with sync script reminders

## [0.1.1] - 2026-03-28

### Added
- Bug report and feature request issue templates
- Pull request template with checklist
- CHANGELOG.md following Keep a Changelog format
- Package.json metadata (description, repository, homepage, keywords, engines)

### Fixed
- LICENSE copyright holder now attributed to JCodesMore

## [0.1.0] - 2026-03-28

### Added
- Initial template scaffold for website reverse-engineering with Claude Code
- `/clone-website` skill for full-site cloning pipeline
- `/build-from-spec` and `/customize` skills
- Parallel builder agents with git worktree isolation
- Chrome MCP integration for design token extraction
- Comprehensive inspection guide and project structure documentation
- Next.js 16 + shadcn/ui + Tailwind CSS v4 base scaffold
- MIT license
- README with badges, demo section, quick start, and star history

[Unreleased]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.6.2...HEAD
[0.6.2]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/JCodesMore/ai-website-cloner-template/releases/tag/v0.1.0
