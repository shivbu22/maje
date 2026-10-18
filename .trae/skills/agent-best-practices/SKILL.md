---
name: "agent-best-practices"
description: "Advanced agent workflows: subagents, MCP, memory, security, and orchestration. Invoke for complex multi-file tasks, parallel work, or agent automation setup."
---

# Agent Best Practices

Advanced AI agent engineering patterns drawn from claude-code-settings, vibekit safety, easy-vibe Stage 3, and awesome-vibe-coding orchestration tools. Use when the task is too big for one agent pass.

## When to Invoke

- Task spans 5+ files or multiple architectural layers
- Need parallel work streams (e.g., frontend + backend simultaneously)
- Setting up automation, MCP servers, or agent tooling
- User mentions "automate this", "multi-agent", "subagent", "MCP"
- Long-running task that will span multiple sessions

## Memory Architecture

The chat window is ephemeral. Use durable memory by writing to files.

### Memory Hierarchy

```
MEMORY.md                    ← project-wide decisions, always loaded first
specs/NNN-[feature].md       ← feature-specific design specs
docs/PRD-*.md                ← product requirements
docs/TechDesign-*.md         ← technical architecture
handoff-YYYY-MM-DD.md        ← session-to-session handoff notes
.trae/skills/*/SKILL.md      ← reusable skills (this directory)
```

### MEMORY.md Format

Append (don't overwrite) entries:

```markdown
## 2026-09-14 — Decision: Animation Stack
- **Decision**: Use GSAP for timeline animations, Framer Motion for component-level
  spring physics, Lenis for smooth scroll. Do NOT mix scroll libraries.
- **Why**: All three are already installed and working in the current stack.
  Consistency prevents scroll conflicts.
- **Files affected**: SmoothScroll.tsx, Reveal.tsx, Hero.tsx, ProductShowcase.tsx
- **Reversible?**: Medium effort — would require rewriting animation calls.

## 2026-09-14 — Decision: Product 3D Strategy
- **Decision**: SpiceTurntable.tsx (R3F) is the only 3D component. Use only for
  featured products on home page and individual product pages.
- **Why**: R3F adds ~150KB JS bundle. Overusing it kills mobile performance.
```

### Session Handoff

When pausing or switching sessions, generate a handoff file:

```markdown
# Handoff: 2026-09-14

## Context & Goal
Building the Maje spice e-commerce site. Currently implementing the product
detail pages with 3D turntable previews.

## Completed
- [x] Home page hero, trust bar, product showcase, sourcing teaser
- [x] Navigation and footer components
- [x] Product data model in lib/data/products.ts
- [x] Products listing page (/products)

## In Progress
- [ ] Individual product pages (/products/[slug]) — ClientPage.tsx exists but
      needs SpiceTurntable integration and proper layout

## Next Actions (Priority Order)
1. Finish /products/[slug]/ClientPage.tsx — add SpiceTurntable, specs section,
   sourcing origin display, add-to-cta flow
2. Build certifications page content
3. Build sourcing page with origin story and map visualization

## Key Files
- src/app/products/[slug]/ClientPage.tsx — file currently being edited
- src/components/product/SpiceTurntable.tsx — reusable 3D component
- src/lib/data/products.ts — product source data

## Open Questions
- [ ] What should the CTA flow be? Direct purchase form, email inquiry, or contact page link?
```

## Multi-Agent Orchestration Patterns

### Pattern 1: Sequential Phased Build (Simplest, Default)

One agent builds in phases, verifies after each. Use TodoWrite to track.

```
Phase 1: Skeleton files (empty components, correct imports) → Verify types
Phase 2: Data + logic (hooks, utils, data fetching) → Verify build
Phase 3: UI + styling (JSX, Tailwind classes) → Verify lint + build
Phase 4: Animations + polish (GSAP, Reveal, hover states) → Browser check
```

### Pattern 2: Researcher / Builder Split

For tasks needing exploration before implementation.

- **Researcher subagent**: Explores docs, checks existing patterns, finds reference implementations. Produces a summary document.
- **Builder agent** (you): Takes the research doc, proposes plan, implements.

How to run researcher: Use a TodoWrite phase or dedicated plan step. Output written to `docs/research-[topic].md`.

### Pattern 3: Parallel Independent Modules

When parts are truly independent (no shared file edits):

1. Plan module A and module B separately, confirming zero file overlap.
2. Implement module A completely, verify.
3. Implement module B completely, verify.
4. Integration phase: wire them together if needed.

**Never edit the same file in parallel work streams.** Conflicts break everything.

### Pattern 4: Adversarial Review

For critical code (security, payment logic, core data models):

1. Implementer writes the code.
2. Reviewer role: read ONLY the changed files, look for bugs. Cannot change code — only report findings with `file:///path#Lstart-Lend` references.
3. Implementer addresses findings.
4. Repeat until reviewer finds zero issues.

## Security & Safety (Vibekit Principles)

Always operate as if the AI output could be malicious or broken.

### Sandboxing Checks

Before running `npm install` for a new package:
- Check npm package reputation (or at minimum: is it on awesome lists? >1000 GitHub stars? Last updated <6 months?)
- Read the package's package.json and README first
- Never run packages from unknown authors with filesystem or network access on production data

### Secret & PII Redaction

- NEVER commit API keys, passwords, or tokens. Use `.env.local` (already gitignored).
- If copying error messages or logs, redact: emails, phone numbers, API keys, internal URLs.
- The `get_llm_config` tool auto-writes real keys — never paste its raw output into code or docs.

### Build/Lint as Safety Net

Every skill that produces code ends with verification:
```bash
npm run build   # Catches type errors, import issues, component misuse
npm run lint    # Catches style issues, unused vars, anti-patterns
```

If either fails, the code is NOT done — fix failures before reporting complete.

## MCP & Tool Selection Strategy

When you need a capability, follow this priority order:

1. **Installed skills first** → Check `.trae/skills/` for relevant skill before building from scratch
2. **Existing project utilities** → `lib/utils.ts`, existing hooks, shared components
3. **Direct tools** → File I/O, RunCommand, search (Grep/Glob/LS), WebFetch
4. **Web search** → Only for documentation lookup or truly novel problems
5. **New code** → Write only if 1-4 don't solve it

### Tool Efficiency Rules

- Batch independent reads/searches into one tool call (parallel execution)
- Use `Grep` instead of reading whole files when looking for patterns
- Use `output_mode: "files_with_matches"` on Grep to narrow scope before reading content
- Avoid chaining 10 sequential reads — plan what you need, batch it

## Anti-Patterns

| Anti-Pattern | Correct Approach |
|-------------|------------------|
| "I'll just fix everything in one big edit" | Phase it. Small batches. Verify between. |
| Editing 7 files in a single plan phase | Max 3 files per phase. Break into 2+ phases. |
| "I remember how this works" without checking | Grep the codebase first. Patterns may differ from your assumption. |
| Writing 500 lines of new code without running build | Code ~100 lines, run build, fix errors, continue. |
| Running unverified shell commands from memory | Read package.json scripts first. Use the npm scripts. |
| Asking the user 10 questions in one message | Ask 1-2 at a time. Wait for answers. Build on the context. |
| Handoff via "see you later" in chat | Write a handoff.md file with the 6 sections above. |
