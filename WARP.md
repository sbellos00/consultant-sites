# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Rules
Always use context7 when I need complex code generation, setup or configuration steps, or
library/API documentation. This means you should automatically use the Context7 MCP
tools to resolve library id and get library docs without me having to explicitly ask.

## Project Overview

Caldera Turbo is a Next.js 16 project that generates professional consultant websites from LinkedIn profiles. The project uses a **template-driven architecture** where consultant data is parsed and rendered through a reusable component system.

### Core Technology Stack
- **Framework**: Next.js 16 (App Router, React 19.2)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion, GSAP
- **UI Components**: shadcn/ui (New York style) + custom Skiper UI components

## Development Commands

### Build & Development
```powershell
# Install dependencies (using pnpm)
pnpm install

# Start development server (http://localhost:3000)
pnpm run dev

# Production build
pnpm run build

# Start production server
pnpm run start
```

### Linting
```powershell
# Run ESLint
pnpm run lint
```

**Note**: This project uses pnpm for package management (see `pnpm-lock.yaml`), but scripts are defined to work with npm.

## Architecture

### Template System

The project uses a **data-driven consultant template system** with two architectural layers:

#### 1. Data Layer (`lib/consultant-template/`)
- **`types.ts`**: Complete TypeScript definitions for all template sections (Hero, Services, Bio, etc.)
- **`parser.ts`**: Markdown parser that converts consultant briefs into structured data
- **`data/*.ts`**: Individual consultant data files (e.g., `laurie-gagnon.ts`)

Each consultant has 11 sections: ConsultantInfo, Hero, PainPoints, Qualifiers, Services, Process, CaseStudies, Testimonials, Bio, FAQ, Contact

#### 2. Presentation Layer (`components/consultant-template/`)
- **`ConsultantTemplate.tsx`**: Main orchestrator component that renders all sections
- **`sections/*.tsx`**: Individual section components (Hero, Bio, Services, etc.)
- **`shared.tsx`**: Shared utilities (PreviewContext, SmoothScroll, etc.)

All sections receive data props conforming to types defined in `lib/consultant-template/types.ts`

### Routing Structure

```
app/
├── page.tsx                           # Landing page (home)
├── layout.tsx                         # Root layout with fonts
├── consultant-template/[slug]/        # Dynamic route for consultants
│   └── page.tsx                       # Maps slugs to consultant data
├── consultant-template-warm/[slug]/   # Variant template (warm theme)
└── laurie-gagnon/                     # Direct route example
    └── page.tsx                       # Custom implementation for specific consultant
```

**Adding a new consultant**:
1. Create data file in `lib/consultant-template/data/[name].ts`
2. Add entry to `consultantDataMap` in `app/consultant-template/[slug]/page.tsx`
3. Access via `/consultant-template/[slug]`

### Styling System

- **Tailwind v4** with custom theme configuration in `globals.css`
- **shadcn/ui** components configured via `components.json` with path aliases
- **Custom fonts**: SF Pro Display (loaded via font-face) + Google Fonts (Bebas Neue, Playfair Display, Geist Mono)
- **Color system**: Uses OKLCH color space for better perceptual uniformity
- **Dark mode**: Configured via `.dark` class

Path aliases (`tsconfig.json`):
- `@/*` → Root directory
- `@/components` → components/
- `@/lib` → lib/
- `@/utils` → lib/utils

### Animation Libraries

1. **Framer Motion** (v12.23.24): Page transitions, scroll animations, AnimatePresence
2. **GSAP** (v3.13.0): Canvas-based animations (e.g., crowd animation on landing page)
3. **Lenis** (v1.3.15): Smooth scrolling implementation

## Key Files

### Configuration
- `next.config.ts`: Next.js configuration (minimal, standard setup)
- `tsconfig.json`: TypeScript with strict mode, path aliases
- `eslint.config.mjs`: ESLint with Next.js core-web-vitals + TypeScript rules
- `components.json`: shadcn/ui configuration with Skiper UI registry

### Core Components
- `app/page.tsx`: Landing page with GSAP-based "crowd" canvas animation
- `components/consultant-template/ConsultantTemplate.tsx`: Main template orchestrator
- `lib/utils.ts`: Utility function `cn()` for className merging (clsx + tailwind-merge)

## Development Patterns

### Working with Consultant Templates

When modifying the template system:
1. **Types first**: Update `lib/consultant-template/types.ts` if adding/changing data structures
2. **Parser**: Update `lib/consultant-template/parser.ts` if changing markdown format
3. **Components**: Update section components in `components/consultant-template/sections/`
4. **Data**: Consultant data files are the source of truth for content

### Component Structure

Most section components follow this pattern:
```tsx
import type { [SectionName]Data } from "@/lib/consultant-template/types";

export function [SectionName]({ data }: { data: [SectionName]Data }) {
  // Component implementation
}
```

### Animation Patterns

- Use `framer-motion`'s `motion.*` components for DOM animations
- Use `useInView` hook for scroll-triggered animations
- Use GSAP for canvas-based animations or complex timelines
- Wrap pages in `SmoothScroll` component for Lenis integration

## Notes

### Windows Development
This project is developed on Windows with PowerShell. Use PowerShell-compatible commands when running shell operations.

### Preview System
The consultant template includes a built-in preview mode with content status indicators (ready/inferred/placeholder). Toggle via `PreviewBanner` component.

### Fonts
Custom SF Pro Display fonts are stored in `public/fonts/`. Google Fonts are loaded via `next/font/google` in `layout.tsx`.

### Public Assets
- Images: `public/images/`
- Fonts: `public/fonts/`
- The landing page uses sprite-based animation from `public/images/peeps/open-peeps-sheet.png`
