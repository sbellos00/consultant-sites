# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Caldera Turbo is a Next.js 16 project that generates professional consultant websites from structured data. It uses a **multi-template architecture** where consultant data from Notion (or local fallback files) is rendered through different visual template variants.

### Core Technology Stack
- **Framework**: Next.js 16.0.7 (App Router, React 19.2.1)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with OKLCH color system
- **Animations**: Framer Motion (scroll reveals, transitions), GSAP (canvas animations), Lenis (smooth scrolling)
- **UI Components**: shadcn/ui (New York style) + Skiper UI registry
- **Data Source**: Notion API with local JSON fallback

## Development Commands

```powershell
# Install dependencies (pnpm required)
pnpm install

# Start development server (http://localhost:3000)
pnpm run dev

# Production build (runs repomix first, then next build)
pnpm run build

# Start production server
pnpm run start

# Run ESLint
pnpm run lint
```

## Architecture

### Multi-Template System

The project renders consultant data through 8 different template variants, each with distinct visual styling:

**Routes:**
- `/consultant-apple/[slug]` - Apple-style clean design
- `/consultant-brutalist/[slug]` - Bold brutalist aesthetic
- `/consultant-friendly/[slug]` - Friendly, approachable style
- `/consultant-minimal/[slug]` - Minimalist approach
- `/consultant-modern/[slug]` - Contemporary design
- `/consultant-playful/[slug]` - Playful, energetic design with clip-path hero animation
- `/consultant-refined/[slug]` - Elegant refined style
- `/consultant-warm/[slug]` - Warm, inviting design

**Data Layer** (`lib/consultant-template/`):
- `types.ts` - TypeScript definitions for all 11 data sections + theme/metadata
- `registry.ts` - Data source routing (Notion → local fallback)
- `parser.ts` - Markdown parser for consultant briefs
- `hero-headline.ts` - Headline parsing with placeholder support

**Presentation Layer** (`components/consultant-template-[variant]/`):
Each template variant contains 14 section components: Navigation, Hero, Problem, Qualifier, Services, Process, CaseStudies, Testimonials, Bio, FAQ, Contact, Footer, Preloader, plus a main `ConsultantTemplate[Variant].tsx` wrapper and `shared.tsx` for utilities

**Template Component Pattern:**
```tsx
import type { SectionNameData } from "@/lib/consultant-template/types";

export function SectionName({ data }: { data: SectionNameData }) {
  // Uses Framer Motion for scroll animations
  // Uses shared.tsx for common utilities and contexts
}
```

### Data Flow

```
Notion Database (@notionhq/client)
    ↓
getConsultantBySlug() [30-day cache, tagged for revalidation]
    ↓
Fallback to local JSON files (lib/consultant-template/data/)
    ↓
ConsultantTemplateData (unified interface)
```

**Environment Variables:**
- `NOTION_API_KEY` - Notion API authentication
- `NOTION_DATABASE_ID` - Target Notion database
- `REVALIDATE_SECRET` - Cache invalidation secret for `/api/revalidate`

### Animation Patterns

- **Framer Motion**: Primary animation library for scroll reveals (`useInView`), staggered children, `AnimatePresence`
- **GSAP**: Canvas-based animations on homepage (crowd animation with sprite sheet)
- **Lenis**: Smooth scrolling wrapper (lazy-loaded via dynamic import)

Common animation config:
```tsx
// Apple-style spring
{ type: "spring", stiffness: 300, damping: 30 }

// Slow easing
{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
```

### Path Aliases

- `@/*` → Root directory
- `@/components` → components/
- `@/lib` → lib/
- `@/ui` → components/ui

### Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Homepage with GSAP crowd canvas animation |
| `app/consultant-[variant]/[slug]/page.tsx` | Dynamic consultant page renderer |
| `app/api/revalidate/route.ts` | On-demand cache invalidation endpoint |
| `lib/consultant-template/types.ts` | Complete data schema (source of truth) |
| `lib/consultant-template/registry.ts` | Data fetching with Notion/local fallback |
| `components/consultant-template-apple/` | Reference template implementation |
| `lib/utils.ts` | `cn()` utility (clsx + tailwind-merge) |

## Working with Templates

**Adding a new consultant:**
1. Add entry to Notion database with `Slug`, `Name`, `Homepage v1` (JSON), `Published` fields
2. Or create local fallback in `lib/consultant-template/data/[slug].ts`
3. Access via `/consultant-[variant]/[slug]`

**Modifying template sections:**
1. Update types in `lib/consultant-template/types.ts` first
2. Update section components in each template variant
3. Each variant's `shared.tsx` contains reusable animations and contexts

**Preview System:**
Templates include `PreviewContext` for showing content status indicators (ready/inferred/placeholder) during development.

## Notes

- Windows development environment (PowerShell commands)
- Custom fonts in `public/fonts/` (SF Pro Display) + Google Fonts via `next/font`
- Sprite-based animation uses `public/images/peeps/open-peeps-sheet.png`

# Rules (pay attention)

1. First think through the problem, read the codebase for relevant files, and write a plan to tasks/todo.md.
2. The plan should have a list of todo items that you can check off as you complete them
3. Before you begin working, check in with me and I will verify the plan.
4. Then, begin working on the todo items, marking them as complete as you go.
5. Please every step of the way just give me a high level explanation of what changes you made
6. Make every task and code change you do as simple as possible. We want to avoid making any massive or complex changes. Every change should impact as little code as possible. Everything is about simplicity.
7. Finally, add a review section to the todo.md file with a summary of the changes you made and any other relevant information.
8. DO NOT BE LAZY. NEVER BE LAZY. IF THERE IS A BUG FIND THE ROOT CAUSE AND FIX IT. NO TEMPORARY FIXES. YOU ARE A SENIOR DEVELOPER. NEVER BE LAZY
9. MAKE ALL FIXES AND CODE CHANGES AS SIMPLE AS HUMANLY POSSIBLE. THEY SHOULD ONLY IMPACT NECESSARY CODE RELEVANT TO THE TASK AND NOTHING ELSE. IT SHOULD IMPACT AS LITTLE CODE AS POSSIBLE. YOUR GOAL IS TO NOT INTRODUCE ANY BUGS. IT'S ALL ABOUT SIMPLICITY