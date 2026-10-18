# AGENTS.md — Majestic Essence (Maje) Project

This file is the FIRST thing any coding agent should read when working on this repository. Read it fully before opening any other file.

## Project Summary

**Majestic Essence** (codename: "Maje") is a premium spice and essence e-commerce and brand showcase website built with Next.js 14. The brand positions itself as artisanal, high-quality, and culturally rooted — NOT a generic grocery or mass-market site.

**URL / Deployment target**: Not yet set up. Default target is Vercel (standard for Next.js).

## Current State

This is an in-progress project. Core layout and home page components are scaffolded. Product routes and inner pages exist as stubs and need content/polish.

### Pages Status

| Route | Status | Notes |
|-------|--------|-------|
| `/` (home) | 🔶 In progress | Hero, TrustBar, ProductShowcase, SourcingTeaser, CtaSections exist. Needs copy refinement and motion tuning. |
| `/products` | 🔶 In progress | Listing page exists. Need to verify grid layout and product cards render correctly. |
| `/products/[slug]` | 🔶 Stub | ClientPage.tsx exists but needs full implementation: SpiceTurntable integration, specs, CTA. |
| `/about` | 🟡 Stub | Empty shell. |
| `/sourcing` | 🟡 Stub | Empty shell. Important for brand story. |
| `/certifications` | 🟡 Stub | Empty shell. |
| `/contact` | 🟡 Stub | Empty shell. |
| `/privacy`, `/terms`, `/export` | 🟡 Stubs | Legal and export info pages. |

### Key Components Status

| Component | Status | Notes |
|-----------|--------|-------|
| Navigation.tsx | ✅ Working | Desktop + mobile? Verify mobile menu. |
| Footer.tsx | ✅ Working | Links, socials, brand copy. |
| PageProgress.tsx | ✅ Working | Scroll progress bar. |
| Hero.tsx | 🔶 In progress | Needs final copy and motion tuning. |
| ProductShowcase.tsx | 🔶 In progress | Grid of featured products — check for SpiceTurntable or image fallback. |
| SpiceTurntable.tsx | ✅ Working | R3F 3D spice jar viewer. Heavy — lazy load it. |
| Reveal.tsx | ✅ Working | Standard fade-up scroll reveal wrapper. Use everywhere. |
| SmoothScroll.tsx | ✅ Working | Lenis provider. Integrated at root. |

## How to Work on This Project

### Always Start Here

1. **Read `maje-rulebook` skill first** → `.trae/skills/maje-rulebook/SKILL.md` — this has the binding rules for code style, file placement, stack usage, and a hard NO list.
2. **Read the component you're modifying** — grep the codebase for existing patterns before writing new code. The rulebook contains an index of "what's already built."
3. **Propose a plan** (use TodoWrite for multi-phase work) before touching files. Even a 2-sentence plan beats zero plan.

### Skills Available in This Repo

These `.trae/skills/` are installed and loaded for every agent session:

| Skill | When to Use It |
|-------|----------------|
| **maje-rulebook** | **ALWAYS** — source of truth for code in this repo |
| **vibe-workflow** | At project/feature start — 5-phase plan→PRD→design→build→verify loop |
| **brainstorming-design** | Before UI work — explore design options with taste/aesthetic guardrails for the spice brand |
| **code-compression** | When context window fills up — 8-level compression system for feeding code efficiently |
| **agent-best-practices** | For complex multi-file tasks — memory, subagents, security, parallel orchestration |

### Build & Verify

After EVERY set of changes, run these and fix ALL issues before considering work done:

```bash
npm run lint
npm run build
```

If either fails, the code is not ready.

### Critical Gotchas (Don't Waste Time On These)

1. **Do NOT add npm packages without asking.** The stack is complete for the scope of this project.
2. **Lenis + scroll = use useLenis() proxy.** Never read `window.scrollY` directly — it will be wrong because Lenis intercepts scroll. Use the hook in `hooks/useMotion.ts`.
3. **Server vs Client components split.** `page.tsx` = server (no hooks, no "use client"). `ClientPage.tsx` = client (animations/interactivity). The pattern is in the maje-rulebook.
4. **SpiceTurntable (R3F) is heavy.** Max one per page. Wrap in `ClientOnly` + dynamic import with `{ ssr: false }`.
5. **All content is data-driven.** Nav, products, footer links — never hardcode strings that should come from `lib/data/*.ts`.

## Data Model Sources

- Products → [src/lib/data/products.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/data/products.ts)
- Site config (nav, footer, brand copy, contact) → [src/lib/data/site.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/data/site.ts)

If a product is missing or nav needs updating, change it in the data file, not inside the component.

## Open Questions / TODOs (Next Up)

These are known unknowns — if you work on any of these, first answer the open question:

1. **CTA flow for products** — What action should `/products/[slug]` drive? Email form? Direct inquiry? "Contact for wholesale"? Link to external Shopify? **This blocks ClientPage.tsx implementation.**
2. **Brand assets** — Are high-res product images available? The SpiceTurntable renders a generic jar — do we have actual jar images/GLTF models?
3. **Sourcing page content** — Do we have origin stories, farm names, or imagery for the sourcing section? This is a key brand differentiator page.
4. **Certifications data** — What certifications does the brand hold? (organic, fair trade, ISO, HACCP, kosher, halal, etc.) Need badge icons + descriptions.
5. **Contact method** — Form submission? Email link? WhatsApp? Phone? Contact page needs decision.

## Tech Environment

- Node version: Check package.json `engines` if set; otherwise Node 18+
- Package manager: npm (lockfile exists — package-lock.json)
- CI/CD: Not set up yet
- Analytics: Analytics.tsx stub exists — need to know provider (GA4, Plausible, none?)
