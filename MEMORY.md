# MEMORY.md — Durable Project Decisions

Append-only file. When a decision is made that affects future coding, log it here. Old entries NEVER get deleted — this is the audit trail.

---

## 2026-09-14 — Skill System Bootstrap

- **Decision**: Created 5 project-local skills under `.trae/skills/` synthesizing best practices from 12 public vibe-coding repos (easy-vibe, awesome-vibe-coding, vibe-coding-prompt-template, rulebook-ai, claude-code-settings, AI-Coding-Style-Guides, vibekit, whisk-api, taste-skill, vibe-kanban, vibe-check-mcp-server, Leonxlnx/taste-skill).
- **Skills installed**:
  1. `maje-rulebook` — binding project-specific code conventions, stack, file placement, NO list
  2. `vibe-workflow` — 5-phase (Research→PRD→TechDesign→AgentFiles→Build) structured execution loop
  3. `brainstorming-design` — design exploration with Maje taste/aesthetics guardrails (premium spice brand)
  4. `code-compression` — 8-level compression for context window efficiency
  5. `agent-best-practices` — memory architecture, multi-agent patterns, security, tool strategy
- **Rationale**: The skill system keeps consistent code quality and prevents the agent from forgetting project conventions between sessions.
- **Reversible?**: Yes. Skills can be edited or removed. No impact on production code.

---

## 2026-09-14 — Stack Lock-In (Confirmed From package.json)

- **Decision**: The stack is fixed based on existing dependencies. No new packages without explicit user approval.
- **Frontend**: Next.js 14 (App Router) + TypeScript + React 18
- **Styling**: Tailwind CSS v3 + `clsx` + `tailwind-merge` via `cn()` in `lib/utils.ts`
- **Animations**: Three libraries, strict division of labor:
  - Lenis → global smooth scroll (provider only)
  - GSAP + ScrollTrigger → scroll timelines, multi-element orchestration
  - Framer Motion → component springs, hover states, mount/unmount
- **3D**: React Three Fiber + Drei (SpiceTurntable component only)
- **Icons**: Lucide React exclusively. No other icon packs.
- **Rationale**: All already installed and working. Adding alternatives creates bundle bloat and API surface inconsistency.
- **Reversible?**: Low — would require migration of all existing call sites.

---

## 2026-09-14 — File Architecture Decision

- **Decision**: Enforce the App Router page split pattern:
  - `page.tsx` = server component (data fetching, metadata, SEO — NO "use client")
  - `ClientPage.tsx` = client component ("use client" — animations, hooks, interactivity)
- **Rationale**: Leverages Next.js streaming/RSC while keeping a clean boundary. Many agents dump "use client" everywhere by habit — the explicit split prevents that.
- **Files affected by convention**: All future `app/**/` routes.
- **Reversible?**: Medium. Could consolidate later but RSC benefits make this the right default.
