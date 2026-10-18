---
name: "code-compression"
description: "8-level code compression for context window efficiency. Invoke when feeding many files to AI, facing token limits, or optimizing code for AI readability."
---

# Code Compression Skill

Maximize context window utilization by applying progressive compression levels to source code before including it in AI prompts. Based on the AI-Coding-Style-Guides 8-level system.

## When to Invoke

- Context window is filling up (>50% used)
- Need to include 5+ source files in a single request
- User mentions "token limit", "context window", "too long"
- Before summarizing a codebase for a new agent session
- When creating agent handoff documents with code references

## The 8 Compression Levels

| Level | Description | Whitespace | Code Structure | Variables | Exports | Comments | Refactoring |
|-------|-------------|-----------|---------------|-----------|---------|----------|-------------|
| **L1** | Clean whitespace only | Basic trim | None | Keep all | Keep | All kept | None |
| **L2** | Merge same-logic lines | Basic | Slight merge | Keep all | Keep | All kept | None |
| **L3** | Shorten local vars | Basic | Moderate | Local only | Keep | All kept | None |
| **L4** | Shorten non-exports | Basic | Moderate | Local + private | Keep | All kept | None |
| **L5** | Full whitespace removal | Full | Max compact | Local + private | Keep | All kept | None |
| **L6** | Remove internal comments | Full | Max compact | Local + private | Keep | Export-only | None |
| **L7** | Remove all comments | Full | Max compact | Local + private | Keep | None | None |
| **L8** | Advanced refactoring | Full | Max + refactor | Local + private | Keep | None | Language features |

## Recommended Usage by Scenario

| Scenario | Default Level | Notes |
|----------|---------------|-------|
| Single file, simple context | **L1** | Readability first |
| 2-4 files, standard task | **L2-L3** | Balance of clarity and size |
| 5-10 files, full module | **L4-L5** | Compress internal details, keep API surface |
| 10+ files, codebase overview | **L6-L7** | Keep exports and types only, strip internals |
| Near token limit, emergency | **L8** | Last resort — verify correctness after |

## Compression Rules by Language

### TypeScript / React (this project's stack)

**Keep intact (never compress):**
- Exported function/class names and their signatures
- Type/interface definitions for exported types
- JSDoc on exported symbols (down to L5)
- JSX structure and component prop names
- Next.js conventions: `page.tsx`, `layout.tsx`, route handlers

**Can compress:**
- Local variable names → single letters or abbreviations
- Internal helper functions → inline if <3 lines
- Internal comments → remove at L6+
- Whitespace, indentation → progressively remove
- Imports → keep, but can merge same-package imports

### Example Transformations

**Before (L0 — original):**
```typescript
// Builds the Longest Prefix Suffix array for KMP algorithm
function buildLPS(pattern: string): number[] {
    const lps: number[] = new Array(pattern.length).fill(0);
    let len = 0;
    let i = 1;
    while (i < pattern.length) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}
```

**After L4 (non-export names shortened):**
```typescript
function buildLPS(p: string): number[] {
    const l: number[] = new Array(p.length).fill(0);
    let n = 0, i = 1;
    while (i < p.length) {
        if (p[i] === p[n]) { n++; l[i] = n; i++; }
        else { n ? n = l[n-1] : (l[i] = 0, i++); }
    }
    return l;
}
```

**After L7 (full compression, export intact):**
```typescript
function buildLPS(p:string):number[]{const l:number[]=new Array(p.length).fill(0);let n=0,i=1;while(i<p.length)p[i]===p[n]?(n++,l[i++]=n):n?n=l[n-1]:(l[i]=0,i++);return l;}
```

## Compression Workflow

When compressing multiple files:

1. **Inventory files** → List all files with line counts and token estimates
2. **Assign levels** → Higher compression for utility files, lower for files being actively modified
3. **Batch and compress** → Apply compression per assigned level
4. **Verify integrity** → Ensure:
   - All exported names preserved exactly
   - Type signatures intact
   - JSX/TSX syntax valid
   - No logic changed (compression is structural only)
5. **Add header** → Prefix compressed sections with:
   ```
   [COMPRESSED L5 — Original: 412 lines / 12.4KB → Compressed: 187 lines / 5.8KB]
   ```

## Decompression Protocol

When a user or agent needs to understand compressed code:

1. State the compression level used
2. Explain: "This code is compressed for context efficiency. Key things to know:"
   - Exported API: list function/class names and signatures
   - Purpose: 1-2 sentence summary
   - If needed: "I can expand this to fully readable form — just ask."
3. On request, expand back to L0 with full variable names and comments

## Anti-Patterns

- **Never** compress code you are about to edit. Work on L0 code, compress only for context feeding.
- **Never** compress at L8 without human approval — it can change semantics.
- **Never** compress config files (tsconfig.json, tailwind.config.js, next.config.js) — keep those L0.
- **Never** compress test files — test readability is more important than token savings.
