---
name: "brainstorming-design"
description: "Collaborative idea-to-design workflow with taste/aesthetics guardrails. Invoke before building features, designing UI/UX, or when user has a vague idea needing structure."
---

# Brainstorming & Design Skill

Collaborative design exploration combining claude-code-settings brainstorming patterns with taste-skill aesthetics principles. Produces clear, user-approved designs before implementation begins.

## When to Invoke

- User describes something to build with ambiguous requirements
- Before implementing UI components or page designs
- When design decisions need to be made (layout, colors, interaction patterns)
- User says "I want X but not sure how it should look/work"
- Before major feature additions or redesigns

## Design Principles for Maje (Spice & Essence Brand)

This project is **Majestic Essence** — a premium spice/essence product website. All design decisions must align with these brand pillars:

1. **Premium & Artisanal** — Not cheap, not mass-market. Feel like a boutique specialty brand.
2. **Warm & Earthy** — Spices come from the earth. Warm tones, natural textures, organic curves.
3. **Sensory & Immersive** — Smell/taste can't be conveyed digitally, so use:
   - Rich photography and 3D (already have SpiceTurntable R3F component)
   - Smooth, deliberate motion (GSAP/Lenis — no jarring animations)
   - Generous whitespace and visual breathing room
4. **Culturally Respectful** — Spices have heritage. Avoid stereotypes; lean into authenticity.

### Color Palette Guidance
- **Primary**: Deep saffron / burnt orange / warm amber
- **Secondary**: Forest green / terracotta / deep burgundy
- **Neutrals**: Warm off-whites, soft charcoals (not pure black/white)
- **Avoid**: Cool blues, neon, anything that says "tech startup"

### Typography Guidance
- **Headings**: Strong serif or display font with character (not generic sans-serif)
- **Body**: Clean, readable serif or warm sans-serif
- **Pairing rule**: Max 2 font families. Never use more than 3 distinct sizes per section.

### Motion & Interaction
- **Scroll**: Smooth Lenis scroll (already set up in `SmoothScroll.tsx`)
- **Reveals**: Staggered fade-ups for sections (see `Reveal.tsx` pattern)
- **Product**: 3D turntable hover interactions, parallax on imagery
- **CTAs**: Subtle scale on hover, not flashy. Color transitions, not bounces.

## The Brainstorming Process

### Step 1: Intent Exploration (Ask Questions One at a Time)

Don't dump all questions at once. Ask ONE question, wait for the answer, then follow up. Start with:

```
What's the core goal here? If this works perfectly, what does the user walk away feeling or doing?
```

Then explore:
1. **Who** is the user for this feature/page?
2. **What** action should they take after seeing it? (1 primary, 1 secondary max)
3. **What's the mood**? (e.g., "exciting product launch" vs "trust-building about sourcing")
4. **What content** do we have to work with? (images, copy, product data)
5. **Constraints**: Technical, timeline, or brand constraints to respect?

### Step 2: Generate 2-3 Distinct Approaches

Never propose just one design. Always offer 2-3 genuinely different options with trade-offs.

Format each option as:
```
Option [Name]: [1 sentence elevator pitch]
- Visual approach: [layout, mood, key design elements]
- Pros: [3 strengths]
- Cons: [2 weaknesses or trade-offs]
- Best for: [when to choose this]
```

**Example options for a product showcase:**
- **Option A: Immersive 3D** — Full-bleed R3F spice turntable, scroll-driven transitions. Best for maximum wow-factor. Higher dev cost, larger bundle.
- **Option B: Editorial Gallery** — Magazine-style imagery with side-scroll product cards. Best for brand storytelling. Simpler, faster to build.
- **Option C: Tabbed Tasting** — Interactive tabs by spice profile (heat, aroma, origin). Best for educating users. Most information-dense.

### Step 3: Recommend and Get Buy-In

State your recommendation clearly with reasoning:
```
Recommendation: Option B (Editorial Gallery)
Why: The sourcing page is about trust and education — the editorial format reads more
like a quality magazine, which reinforces the premium brand position. It also loads
fast and works reliably on mobile. We can add Option A's 3D element as an enhancement
on individual product pages.
```

Wait for user approval before proceeding. If they pick another option or want to mix elements, iterate.

### Step 4: Specify the Design

Once direction is approved, produce a concrete design spec covering:

```
Design Spec: [Feature Name]

1. Layout Structure
   - Section order and hierarchy
   - Approximate proportions (e.g., "Hero: 80vh, split 50/50 text/image")
   - Responsive behavior (mobile: stacked, desktop: side-by-side)

2. Visual Elements
   - Color usage (which palette colors where)
   - Typography choices and sizes
   - Image/3D treatments (already have SpiceTurntable — which products use it?)

3. Interaction & Motion
   - Scroll behavior and reveal patterns
   - Hover states for interactive elements
   - Any animations or transitions (reference existing Reveal.tsx pattern)

4. Components Needed
   - New files to create (with paths)
   - Existing components to reuse (Navigation, Footer, Reveal, etc.)

5. Content Placeholders
   - What copy is needed (user must provide)
   - What imagery/products exist already (check data/products.ts)
```

Save design specs to `specs/NNN-[feature]-design.md`.

### Step 5: Implementation Check

After building, do a design review pass before calling it done:

```
Design Self-Check:
- [ ] Brand alignment: Does this feel like a premium spice brand, not a generic site?
- [ ] Color discipline: ≤3 colors per section, warm tones dominant
- [ ] Motion quality: Animations are smooth, purposeful, not distracting
- [ ] Readability: Line lengths comfortable, text has contrast
- [ ] Responsiveness: Works on 375px mobile through 1920px desktop
- [ ] Performance: Lighthouse score unaffected (no layout shift, lazy images)
```

## Anti-Patterns to Block

- **Generic SaaS landing page syndrome** — If it could be a crypto or AI startup site, it's wrong. Start over.
- **Too many colors** — If a section uses the full rainbow, strip it back.
- **Animation overkill** — If elements are flying around for no reason, tone it down. Motion must have purpose (draw attention, show hierarchy, delight).
- **Ignoring existing components** — This project has `Reveal.tsx`, `Navigation.tsx`, `SpiceTurntable.tsx`, `SmoothScroll.tsx`. Use them. Don't reimplement scroll logic.
