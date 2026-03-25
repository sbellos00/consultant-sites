# Task: Create consultant-nopic template

## Design Direction (from references)
Inspired by caldera.agency, Joe's consultant site, and pran.io. The aesthetic is **typography-driven** — no photos, visual interest comes from bold type, color blocks, and structured layouts.

Key aesthetic choices:
- **Hero**: Full-width colored background (muted/sophisticated), centered large headline, no image — typography IS the hero
- **Color scheme**: White/neutral-50 base with a dark accent (near-black) and one muted color for hero/section backgrounds
- **Typography**: Oversized bold headings as visual anchors, clean sans-serif body
- **Services**: Card grid layout (like caldera.agency's "All-In-One Website Package")
- **Process**: Clean numbered steps with bold titles (like Joe's Strategy & Implementation layout)
- **Case Studies**: Structured cards or table-like layout (like pran.io awards table)
- **Testimonials**: Clean quote cards, no avatars
- **Bio**: Text-only — career timeline, credentials, narrative. No photo. Initials or icon placeholder
- **FAQ**: Clean accordion (like caldera.agency)
- **Contact**: Centered CTA with form fields or buttons
- **Footer**: Simple multi-column links

## Distinction from minimal template
- No photo in Hero (remove image column entirely, full-width centered text)
- No photo in Bio (text-only layout, rearranged to not feel empty)
- Preview note flag: "No photo found — with a professional photo this site would look more trustworthy and polished"
- Different color palette and overall visual rhythm

## Todo

### Setup
- [ ] Create `app/consultant-nopic/[slug]/page.tsx` (route)
- [ ] Create `app/consultant-nopic/[slug]/layout.tsx` (layout + fonts)
- [ ] Create `app/consultant-nopic/[slug]/styles.css` (base styles)

### Components (copy from minimal, restyle)
- [ ] `components/consultant-template-nopic/index.ts` (barrel export)
- [ ] `components/consultant-template-nopic/ConsultantTemplateNopic.tsx` (main wrapper + nopic preview note)
- [ ] `components/consultant-template-nopic/shared.tsx` (shared utils, adapted colors)
- [ ] `components/consultant-template-nopic/sections/index.ts` (section exports)

### Sections (new aesthetic, same data)
- [ ] `Navigation.tsx` — clean fixed nav
- [ ] `Hero.tsx` — full-width, colored bg, centered headline, stats row, NO photo
- [ ] `Problem.tsx` — pain points with bold typography
- [ ] `Qualifier.tsx` — qualifiers list
- [ ] `Services.tsx` — card grid layout
- [ ] `Process.tsx` — numbered steps, bold titles
- [ ] `CaseStudies.tsx` — structured cards
- [ ] `Testimonials.tsx` — quote cards, no avatars
- [ ] `Bio.tsx` — text-only, career + credentials, NO photo
- [ ] `FAQ.tsx` — clean accordion
- [ ] `Contact.tsx` — centered CTA
- [ ] `Footer.tsx` — simple footer
- [ ] `Preloader.tsx` — preloader animation

## Review
(to be filled after completion)
