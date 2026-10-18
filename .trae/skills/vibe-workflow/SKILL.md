---
name: "vibe-workflow"
description: "Structured 5-step vibe coding workflow (Research→PRD→TechDesign→AgentFiles→Build). Invoke at project start, before major features, or when scope is unclear."
---

# Vibe Workflow

Structured AI-assisted development pipeline combining vibe-coding-prompt-template, easy-vibe learning paths, and rulebook-ai environment management. Use this to turn ideas into verified, shippable code.

## When to Invoke

- Starting a new project or major feature
- User says "build X" without clear scope
- Before refactoring or adding complex functionality
- When planning is needed before coding
- User mentions "vibe", "plan", "workflow", or "PRD"

## The 5-Phase Loop

```
Idea → Phase 1 (Think) → Phase 2 (Build) → Verify → Iterate
```

### Phase 1: Thinking (Do this BEFORE writing code)

#### Step 1 — Deep Research (20-30 min)
Validate the idea before committing. Ask the user targeted questions:

```
1. What problem does this solve? Who is the user?
2. Who are the top 3 competitors? What do they do well/poorly?
3. What is the absolute minimum scope for a usable MVP?
4. What risks or unknowns exist (technical, business, UX)?
5. What does success look like — how do we know it worked?
```

If browser tools are available, research competitors and demand signals. Save output to `docs/research-[feature].md`.

#### Step 2 — Product Requirements (PRD) (15-20 min)
Turn the idea into a buildable scope. Produce a document with:

```markdown
# PRD: [Feature Name]

## Problem Statement
## User Personas (1-3 max)
## User Stories (As a ___, I want ___ so that ___)
## MVP Scope — MUST have / SHOULD have / WON'T have
## Acceptance Criteria (testable, specific)
## Non-Goals (explicitly what we are NOT building)
## Success Metrics
```

Save to `docs/PRD-[feature]-MVP.md`. Get user approval before moving on.

#### Step 3 — Technical Design (15-20 min)
Pick a stack and architecture you can actually ship. For this Maje Next.js project, default to:

- **Frontend**: Next.js 14 App Router + TypeScript + Tailwind CSS (already in use)
- **Animations**: GSAP + Framer Motion + Lenis smooth scroll (already in use)
- **3D**: React Three Fiber + Drei (already in use)
- **UI**: Lucide icons + custom components
- **State**: Next.js built-ins (server components, client state via hooks)
- **Deployment**: Vercel (standard for Next.js)

The Tech Design must answer:
1. Files/directories that will be created or modified
2. Component hierarchy and data flow
3. External libraries needed and why
4. Verification commands (build, lint, tests)
5. Known technical risks and mitigations

Save to `docs/TechDesign-[feature]-MVP.md`.

### Phase 2: Execution (Build in the IDE)

#### Step 4 — Set Up Agent Context
Before writing any code, ensure these exist and are loaded:
1. `AGENTS.md` — project-wide instructions
2. Project skill files (`.trae/skills/*/SKILL.md`)
3. `MEMORY.md` — durable decisions and state
4. `docs/PRD-*.md` + `docs/TechDesign-*.md` from Phase 1

If any are missing, create or reference them now.

#### Step 5 — Build in Small, Verified Passes

**The Plan-Execute-Verify Loop:**
```
┌────────────┐     ┌────────────┐     ┌────────────┐
│  📝 Plan   │────▶│  ⚡ Execute │────▶│  🔍 Verify  │
│ (Approve)  │     │ (One Feat)  │     │   (Test)    │
└────────────┘     └────────────┘     └────────────┘
      ▲                                         │
      └─────────────────────────────────────────┘
```

**Rules for execution:**

1. **Propose a plan first.** Break work into phases of 1-3 files each. Present the plan, wait for user approval (or auto-proceed if user said "just build it"), then execute.
2. **One phase at a time.** Don't batch 10 file changes together. After each phase, verify before moving on.
3. **Run verification after every phase.** For this project:
   ```bash
   npm run build
   npm run lint
   ```
4. **Use TodoWrite for multi-phase work.** Always have an explicit, visible task list.
5. **After each feature, summarize what changed** with file links using `file:///absolute/path#Lstart-Lend` format.

### Artifact-First Memory

Never rely on chat history alone. Write durable facts to files:
- Decisions → `MEMORY.md` (append, don't overwrite)
- Feature specs → `specs/NNN-[feature].md`
- Session handoffs → `handoff-YYYY-MM-DD.md`
- Research, PRD, Tech Design → `docs/` directory

When starting a new session or resuming after a pause, load these files first.

### Common Pitfalls to Avoid

| Pitfall | Antidote |
|---------|----------|
| Skipping planning to "just code" | Spend 5 min on a mini PRD even for small features |
| Too many files changed at once | Max 3 files per plan phase |
| Not running build/lint | Run after EVERY phase, not just at the end |
| Overengineering the MVP | Cut scope aggressively. WON'T HAVE list is as important as MUST HAVE |
| Forgetting edge cases | List them explicitly in Tech Design's "Known risks" |
| Scope creep mid-build | If user adds new requirements, pause and update the PRD/Tech Design first |
