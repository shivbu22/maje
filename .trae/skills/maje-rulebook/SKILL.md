---
name: "maje-rulebook"
description: "Maje project-specific coding rules, conventions, architecture, and component patterns. Invoke on EVERY code change in this repository. This is the source of truth for how code should be written here."
---

# Maje Rulebook

Project-specific rules, conventions, and patterns for the **Majestic Essence** Next.js website. This is the binding rulebook — if this file says to do something, it overrides general advice from other skills.

## When to Invoke

- **ALWAYS** when writing, modifying, or reviewing code in this project
- Before adding new dependencies
- When creating new pages, components, hooks, or utilities
- When in doubt about how something should be structured

---

## Tech Stack & Conventions (Do Not Deviate)

| Layer | Choice | Where Configured |
|-------|--------|------------------|
| Framework | Next.js 14 App Router (TypeScript) | [package.json](file:///c:/Users/ahiva/Documents/trae_projects/Maje/package.json#L12) |
| Styling | Tailwind CSS v3 + `clsx` + `tailwind-merge` via `cn()` helper | [tailwind.config.js](file:///c:/Users/ahiva/Documents/trae_projects/Maje/tailwind.config.js), [lib/utils.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/utils.ts) |
| Animations | GSAP (timelines/scroll), Framer Motion (springs), Lenis (smooth scroll) | [SmoothScroll.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/providers/SmoothScroll.tsx) |
| 3D | React Three Fiber + Drei | [SpiceTurntable.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/product/SpiceTurntable.tsx) |
| Icons | Lucide React (only — no other icon packs) | [package.json](file:///c:/Users/ahiva/Documents/trae_projects/Maje/package.json#L24) |
| Theming | next-themes (light/dark if needed) | [package.json](file:///c:/Users/ahiva/Documents/trae_projects/Maje/package.json#L25) |

**CRITICAL RULE**: No new npm packages without explicit user approval. The existing stack covers everything needed for this site. If you think a package is needed, first explain WHY and show that it cannot reasonably be done with what's already installed.

---

## Project Structure & File Placement

```
src/
├── app/                          ← Next.js App Router pages (SERVER components by default)
│   ├── layout.tsx                ← Root layout — Navigation, Footer, providers, global CSS
│   ├── page.tsx                  ← Home page
│   ├── globals.css               ← Global styles + Tailwind directives + custom CSS
│   ├── [route]/
│   │   ├── page.tsx              ← SERVER component: data fetching, metadata, SEO
│   │   └── ClientPage.tsx        ← CLIENT component ("use client") — interactivity, animations
│   └── products/[slug]/
│       ├── page.tsx              ← SERVER: get product by slug, pass to ClientPage
│       └── ClientPage.tsx        ← CLIENT: 3D viewer, interactions, state
├── components/
│   ├── layout/                   ← Navigation.tsx, Footer.tsx, PageProgress.tsx (shell)
│   ├── home/                     ← Hero.tsx, ProductShowcase.tsx, etc. (home-specific)
│   ├── product/                  ← SpiceTurntable.tsx, product cards (reusable product UI)
│   ├── motion/                   ← Reveal.tsx (reusable animation wrappers)
│   ├── AppShell.tsx              ← Main layout wrapper
│   ├── ClientOnly.tsx            ← No-SSR wrapper for client-only code
│   └── Analytics.tsx             ← Analytics/tracking scripts
├── hooks/
│   └── useMotion.ts              ← Custom hooks (all here, never inline in components)
├── lib/
│   ├── data/                     ← products.ts, site.ts — static content and data
│   └── utils.ts                  ← cn() and shared utility functions
└── providers/
    └── SmoothScroll.tsx          ← Context providers (Lenis, next-themes, etc.)
```

### File Placement Rules

1. **Pages go in `app/`** with Next.js conventions. Every route folder has a `page.tsx` (server). If interactivity is needed, add `ClientPage.tsx` alongside it (client).
2. **Reusable UI goes in `components/`** organized by concern (layout, home, product, motion). Don't dump everything in one flat folder.
3. **Shared logic goes in `hooks/`** (if it uses React hooks) or `lib/utils.ts` (if pure functions).
4. **Data/content goes in `lib/data/`** — no hardcoded product lists or nav items inside components. Data-driven only.

**Example page pattern (ALWAYS follow this):**

`src/app/about/page.tsx` (SERVER — no "use client"):
```tsx
import ClientPage from "./ClientPage"

export const metadata = { title: "About — Majestic Essence" }

export default function Page() {
  return <ClientPage />
}
```

`src/app/about/ClientPage.tsx` (CLIENT — only if animations/interactivity needed):
```tsx
"use client"

import Reveal from "@/components/motion/Reveal"

export default function ClientPage() {
  return (
    <section className="...">
      <Reveal><h1>...</h1></Reveal>
    </section>
  )
}
```

If the page has NO client-side interactivity (just static JSX), `ClientPage.tsx` is optional — put everything in `page.tsx`.

---

## Coding Rules

### TypeScript

- **Strict mode is on.** No `any` unless you can explain why it's unavoidable. If you must use `any`, leave a comment explaining.
- Prefer `type` over `interface` for object shapes. Use `interface` only for OOP-style extends patterns.
- Type all function parameters and return values. Do not rely on inference for exported functions.
- For React components: type the props object (no implicit `any`).

### React & Next.js

- **Server components by default.** Only add `"use client"` when you need: hooks (useState, useEffect, useRef), event handlers, animations, or browser APIs.
- **Never** put `"use client"` on a server `page.tsx`. Use the ClientPage split pattern above.
- Import paths: Use `@/components/...`, `@/lib/...`, `@/hooks/...` (alias is configured — check tsconfig).
- No default exports for shared utilities (named exports only). Default exports OK for pages and ClientPages (Next.js convention).

### Styling (Tailwind + cn())

- **Use Tailwind utility classes for everything.** No inline `style={{}}` objects unless it's dynamic values from JS (e.g., CSS custom props set from scroll position).
- Use `cn()` from `lib/utils.ts` for conditional classes. Never template-string it yourself.
  ```tsx
  // GOOD
  className={cn("text-lg", isActive && "text-amber-600 font-bold")}
  // BAD — don't do this
  className={`text-lg ${isActive ? "text-amber-600 font-bold" : ""}`}
  ```
- If you write custom CSS in `globals.css`, scope it to a class. No bare element selectors except for CSS resets.
- Mobile-first: write base classes for mobile, use `md:` / `lg:` breakpoints for larger screens. The design targets: mobile (≤390px), tablet (768px), desktop (1280px+).

### Animation Rules

This project has THREE animation libraries with clear separation. **Crossing the streams causes bugs.**

| Library | Use For | File Examples |
|---------|---------|---------------|
| **Lenis (via SmoothScroll provider)** | Global smooth scroll behavior | Provider only — do NOT instantiate Lenis in components |
| **GSAP (ScrollTrigger + Timelines)** | Scroll-driven animations, orchestrated multi-element sequences | `Hero.tsx`, `ProductShowcase.tsx`, `PageProgress.tsx` |
| **Framer Motion** | Component-level springs, hover states, mount/unmount animations | Individual cards, buttons, `Reveal.tsx` wrapper |

**Rules:**
- Use `Reveal.tsx` wrapper for standard fade-up-on-scroll sections. Don't reimplement this.
- For GSAP: Use `useMotion.ts` hook's `useLenis()` to get the scroller proxy for ScrollTrigger. Do NOT hardcode `window.scrollY` or `document.documentElement.scrollTop`.
- NEVER mix Lenis with `overflow: hidden` on `<body>` or `html`. It breaks scroll.
- Performance: No more than one GSAP timeline with ScrollTrigger per section. If you need 5 elements to stagger, batch them into ONE timeline.

### Component Patterns

- **Props interface first.** Every component defines its props at the top of the file.
- **No prop drilling > 2 levels.** If data flows through 3+ components, lift to context or restructure.
- **Colocate** — Component, its types, and its styles all in one file. Don't split into separate `types.ts`, `styles.css` unless it's shared across 3+ files.
- **Lucide icons only.** Don't import from other icon packs. Match icon size to surrounding text size.

### Performance

- Images: Use Next.js `<Image>` component always. Set `width`/`height` or `fill`. Always add `alt` text.
- 3D: SpiceTurntable is heavy. Wrap in `<ClientOnly>` + lazy load with `dynamic(() => import(...), { ssr: false })`. Never render more than one R3F canvas per page.
- No `useEffect` with empty deps running on every render. Clean up subscriptions and event listeners.
- Run `npm run build` before declaring anything done. If build warnings exist, address them.

---

## Data & Content (lib/data/)

### products.ts Structure

All product content is data-driven. Check the existing shape in [products.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/data/products.ts) before adding new products:

```typescript
export type Product = {
  slug: string           // URL-safe, kebab-case
  name: string           // Display name
  tagline: string        // 5-8 words
  description: string    // 2-3 sentences
  origin: string         // Country/region
  flavorNotes: string[]  // 3-5 tasting notes
  certifications?: string[]
  image: string          // Public path or URL
  color?: { primary: string; accent: string }  // For 3D accent
}
```

### site.ts Structure

Navigation, footer links, brand copy, contact info — all here. No hardcoded nav items.

```typescript
export const navLinks = [
  { label: "Products", href: "/products" },
  // ...
]
```

---

## Workflow for Making Changes

### Step-by-Step Every Time

1. **Grep first.** Search the codebase for patterns before writing. Want a card component? Check if one exists. Want an animation pattern? Check `Reveal.tsx`.
2. **Read relevant files.** If modifying `Navigation.tsx`, read it first. Understand the existing structure and naming.
3. **Make the change.** Follow the conventions above.
4. **Run `npm run lint`.** Fix every warning.
5. **Run `npm run build`.** The build MUST pass. Zero type errors, zero import errors.
6. **Self-check against this rulebook.** Did you break any rules above?

### Commit Hygiene

(When the user asks for commits — not done automatically.)

- Conventional format: `type(scope): message`
  - `feat(products): add saffron product page`
  - `fix(nav): mobile menu z-index overlap with hero`
  - `refactor(anim): consolidate hero timeline logic`
  - `docs: update product data`
- One logical change per commit. No "misc fixes" or "various updates" commits.

---

## What's Already Built (Don't Rebuild)

Before writing anything, check if it exists:

| Capability | Where It Lives |
|-----------|----------------|
| Smooth scroll setup | [SmoothScroll.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/providers/SmoothScroll.tsx) |
| Scroll reveal wrapper | [Reveal.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/motion/Reveal.tsx) |
| Conditional class helper | [cn() in utils.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/utils.ts) |
| 3D spice turntable | [SpiceTurntable.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/product/SpiceTurntable.tsx) |
| Product data | [products.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/data/products.ts) |
| Site config / nav / footer | [site.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/lib/data/site.ts) |
| SSR bypass wrapper | [ClientOnly.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/ClientOnly.tsx) |
| Motion hooks (Lenis proxy etc.) | [useMotion.ts](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/hooks/useMotion.ts) |
| Navigation bar | [Navigation.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/layout/Navigation.tsx) |
| Footer | [Footer.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/layout/Footer.tsx) |
| Scroll progress bar | [PageProgress.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/layout/PageProgress.tsx) |
| App shell wrapper | [AppShell.tsx](file:///c:/Users/ahiva/Documents/trae_projects/Maje/src/components/AppShell.tsx) |

If something on this list is broken, fix it. If it's missing a feature, extend it. But do NOT create a parallel competing component with the same purpose.

---

## Hard "No" List

Things that are explicitly forbidden in this project. If you're tempted to do any of these, stop and ask the user first.

1. ❌ Adding npm packages without asking
2. ❌ Using CSS-in-JS libraries (styled-components, emotion, etc.) — Tailwind only
3. ❌ Installing another animation library (4 is already too many)
4. ❌ Writing raw CSS resets that target bare HTML elements (use globals.css carefully, scoped)
5. ❌ Putting `"use client"` on root `layout.tsx` or server route pages
6. ❌ `document.querySelector` or direct DOM refs in server components
7. ❌ Hardcoded nav links, product names, or footer content — must come from `lib/data/*`
8. ❌ Commenting out large blocks of code instead of deleting them (git exists for a reason)
9. ❌ `any` type without a `// TODO:` comment explaining the workaround
10. ❌ Leaving console.log in production code — remove before PR/done
