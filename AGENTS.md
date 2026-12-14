<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server (mandatory default port: `3303` → `http://localhost:3303`)
- `npm run build` — Production build
- `npm run start` — Start production server (default port: `3303`)
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build (mandatory before concluding any code change)

## Strict Engineering & Documentation Governance (Mandatory)
Every change in this repository MUST adhere to world-class software house documentation standards. **No task, feature, bugfix, refactor, or release is considered complete until all affected living documents are updated in the same commit/turn:**

1. **Developer Notes & Architecture Decisions (`docs/ENGINEERING_NOTES.md`) — MANDATORY:**
   - Update whenever architecture, routes, shared components, data schemas, dependencies, build/runtime config, or rendering invariants change.
   - Record explicit Architecture Decision Records (ADRs), component/route ownership, browser/WebGL/scroll caveats, and performance notes.
2. **Bug & Incident Registry (`docs/BUGS.md`) — MANDATORY:**
   - Log every discovered or user-reported bug, visual defect, lint/type/build failure, or runtime edge case with a sequential ID (`BUG-YYYY-NNN`), Severity (`P0`–`P3`), Status (`OPEN` | `IN_PROGRESS` | `RESOLVED` | `WONTFIX`), Reproduction Steps, Root Cause, Affected Files, Fix Details, and Verification Evidence.
   - Never delete resolved bugs from history; update their status to `RESOLVED` with exact root cause and verification commands run.
3. **Release Notes & Changelog (`CHANGELOG.md` & `docs/RELEASE_NOTES.md`) — MANDATORY:**
   - Maintain `CHANGELOG.md` strictly per [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning (`[Unreleased]` for ongoing changes; dated version sections on release).
   - Maintain user-facing & engineering release summaries, upgrade/runtime notes, and known gaps in `docs/RELEASE_NOTES.md`.
4. **Runtime & Quality Gate Enforcement:**
   - `npm run dev` MUST default to port `3303` (`next dev -p 3303`). Never alter the default dev port without updating `package.json`, `AGENTS.md`, and `docs/ENGINEERING_NOTES.md`.
   - Never yield code changes without passing `npm run check` and verifying rendered UI / runtime behavior when UI or behavior is touched.

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utilities or scoped CSS; avoid inline styles unless behavior needs dynamic values
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    sites/<site>/   # Source-specific components, including extracted SVGs
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  sites/<site>/     # Source-specific images, fonts, video, and other assets
docs/
  ENGINEERING_NOTES.md  # Architecture decisions, developer notes, runtime invariants
  BUGS.md               # Strict bug & incident registry (open, resolved, known gaps)
  RELEASE_NOTES.md      # Detailed release notes per milestone/version
  research/<site>/      # Page brief, asset map, and inspection evidence
  design-references/    # Screenshots and visual references
scripts/            # Asset download scripts
.agents/
  skills/
    clone-website/  # Canonical cross-agent cloning workflow
.claude/
  commands/
    clone-website.md # Thin Claude Code invocation bridge
CHANGELOG.md        # Keep a Changelog version history
```

## Agent Workflow
- Edit `.agents/skills/clone-website/` for cloning-workflow changes. It is the canonical skill used by Codex, Cursor, and OpenCode.
- Keep `.claude/commands/clone-website.md` as a thin Claude Code bridge to the canonical skill; do not duplicate the workflow there.
