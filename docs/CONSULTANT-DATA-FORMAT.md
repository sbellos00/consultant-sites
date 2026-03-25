# Consultant Template Data Format

This document explains how to generate JSON data files for consultant websites from unstructured data (resumes, bios, LinkedIn profiles, etc.).

---

## Table of Contents

1. [Overview](#overview)
2. [Data Flow](#data-flow)
3. [Content Status System](#content-status-system)
4. [Placeholder System](#placeholder-system)
5. [Complete Data Structure](#complete-data-structure)
6. [Section-by-Section Guide](#section-by-section-guide)
7. [Theme Configuration](#theme-configuration)
8. [Creating a New Consultant File](#creating-a-new-consultant-file)
9. [Best Practices](#best-practices)

---

## Overview

Each consultant website is powered by a single TypeScript data file that exports a `ConsultantTemplateData` object. This object contains all the content, styling, and metadata for the consultant's website.

**Key Principles:**
- Data is structured, not freeform markdown
- Each section has a `status` field indicating content readiness
- Individual items can be marked as placeholders
- Theme colors and fonts are configurable per consultant

---

## Data Flow

```
Notion Database (primary source)
       │
       ▼
   JSON stored in "Homepage v1" field (rich_text)
       │
       ▼
   Parsed at runtime by lib/notion/client.ts
       │
       ▼
   Falls back to local files if Notion fails
       │
       ▼
   ConsultantTemplateData → React components
```

**For Notion:**
- Store the JSON as plain text in a rich_text property called "Homepage v1"
- The JSON is parsed at runtime

**For Local Files:**
- Create a `.ts` file in `lib/consultant-template/data/`
- Use `createConsultantData()` helper for type safety and defaults

---

## Content Status System

Every major section has a `status` field with three possible values:

| Status | Meaning | Visual Treatment |
|--------|---------|------------------|
| `"ready"` | Content is verified, complete, and approved | Displayed normally |
| `"inferred"` | Content was generated/inferred from source material, needs review | May show review badge |
| `"placeholder"` | Content is generic/missing, must be replaced before launch | Shows warning indicators |

**Example:**
```typescript
hero: {
  headlineHave: "vision",
  headlineNeed: "systems",
  // ... other fields
  status: "inferred"  // ← This section needs client review
}
```

---

## Placeholder System

Beyond section-level status, individual data items can be marked as placeholders:

### Stats (Hero section)
```typescript
stats: [
  { value: 20, suffix: "+", label: "Years Experience", isPlaceholder: false },
  { value: 0, label: "Clients Served", isPlaceholder: true }  // ← Needs real data
]
```

### Case Studies
```typescript
caseStudies: [
  {
    client: "Example Corp",
    industry: "Technology",
    // ... other fields
    isPlaceholder: true  // ← This is a template example, not real
  }
]
```

**When `isPlaceholder: true`:**
- The item may be visually de-emphasized or hidden
- It signals to reviewers that this needs real content
- Stats with `value: 0` and `isPlaceholder: true` may not render

---

## Complete Data Structure

```typescript
interface ConsultantTemplateData {
  theme: ThemeConfig;
  consultant: ConsultantInfo;
  hero: HeroData;
  painPoints: PainPointsData;
  qualifiers: QualifiersData;
  services: ServicesData;
  process: ProcessData;
  caseStudies: CaseStudiesData;
  testimonials: TestimonialsData;
  bio: BioData;
  faq: FAQData;
  contact: ContactData;
  metadata: MetaData;
}
```

---

## Section-by-Section Guide

### 1. Theme Configuration

Controls the visual identity of the site.

```typescript
theme: {
  accentColor: "#1400ff",  // Hex color for buttons, links, accents
  fonts: {
    serif: "Playfair Display",   // Headlines, display text
    sans: "SF Pro Display"       // Body text, UI elements
  }
}
```

**Tips:**
- Pick accent colors from the consultant's brand or LinkedIn banner
- Default fonts work well for most consultants
- Test contrast ratios for accessibility

---

### 2. Consultant Info

Basic identity information.

```typescript
consultant: {
  name: "Laurie Gagnon",                          // Full name
  role: "Education Consultant",                   // Title/role
  tagline: "Partnering to design...",            // One-line value prop
  email: "email@example.com",                    // Optional: Contact email
  location: "Somerville, Massachusetts",         // City, State/Country
  linkedin: "https://linkedin.com/in/...",       // Optional: LinkedIn URL
  calendly: "https://calendly.com/..."           // Optional: Scheduling link
}
```

**Required:** `name`, `role`, `tagline`, `location`
**Optional:** `email`, `linkedin`, `calendly`

---

### 3. Hero Section

The main above-the-fold content.

```typescript
hero: {
  // FLEXIBLE HEADLINE - Choose ONE approach:
  
  // Option A: Custom headline (recommended for new consultants)
  // Placeholders: {have}, {need}, {accent}text{/accent}, {br} (line break)
  headline: "Transform your {have} into lasting {need}.",
  
  // Option B: Legacy have/need format (backwards compatible)
  // Renders as: "You have the vision. You need the systems."
  headlineHave: "vision",      // "You have the ___"
  headlineNeed: "systems",     // "You need the ___"
  
  // Both options require headlineHave/headlineNeed as fallback values
  
  subtext: "Partnering with schools...",  // 1-2 sentence value proposition
  ctaText: "Let's Talk",       // Button text
  stats: [
    { 
      value: 20,               // Numeric value
      prefix: "",              // Optional: "$", etc.
      suffix: "+",             // Optional: "+", "%", "M", etc.
      label: "Years Experience",
      isPlaceholder: false 
    }
  ],
  headshot: "https://...",     // Optional: URL to headshot image
  status: "inferred"
}
```

**Headline Examples:**

```typescript
// Legacy format (no headline field) - renders as:
// "You have the vision. You need the systems."
hero: {
  headlineHave: "vision",
  headlineNeed: "systems",
}

// Custom headline with placeholders:
// "Transform your vision into lasting systems."
hero: {
  headline: "Transform your {have} into lasting {need}.",
  headlineHave: "vision",  // Fills {have}
  headlineNeed: "systems", // Fills {need}
}

// Custom headline with accent markers:
// "The future is bright."
hero: {
  headline: "The future is {accent}bright{/accent}.",
  headlineHave: "",
  headlineNeed: "",
}

// Completely custom headline:
// "Strategy that scales."
hero: {
  headline: "Strategy that {accent}scales{/accent}.",
  headlineHave: "scales",
  headlineNeed: "",
}

// Multi-line headline with line break:
// "You have the vision.
//  We build the systems."
hero: {
  headline: "You have the {have}.{br}We build the {need}.",
  headlineHave: "vision",
  headlineNeed: "systems",
}
```

**Generating from unstructured data:**
- `headline`: Use for consultants who need a unique headline format
- `headlineHave/headlineNeed`: Extract from their positioning or create from their value prop
- `stats`: Look for concrete numbers (years experience, clients served, etc.)
- Mark stats as `isPlaceholder: true` if you're guessing or using defaults

---

### 4. Pain Points ("The Gap")

The problems the consultant solves.

```typescript
painPoints: {
  label: "The Gap",            // Section label
  headline: "The distance between intention and impact",
  description: "Education leaders know where they want to go...",
  painPoints: [
    {
      label: "The Vision-Execution Gap",
      text: "Your team is aligned on the destination...",
      iconKeyword: "clock"  // Must be one of: clock, users, refresh, target, chart, shield
    }
  ],
  quote: "Equitable systems are possible...",  // Consultant's philosophy
  status: "inferred"
}
```

**Icon Keywords:**
- `"clock"` - Time, delays, urgency
- `"users"` - Team, capacity, people
- `"refresh"` - Change, sustainability, turnover
- `"target"` - Goals, alignment, focus
- `"chart"` - Data, metrics, growth
- `"shield"` - Security, protection, stability

**Generating from unstructured data:**
- Read their LinkedIn "About" for problems they mention solving
- Check their articles/posts for recurring themes
- 3 pain points is ideal

---

### 5. Qualifiers ("Who I Work With")

Helps visitors self-select.

```typescript
qualifiers: {
  label: "Who I Work With",
  headline: "This might be a fit if...",
  description: "I partner with education leaders who...",
  items: [
    "You're a school, district, or education organization ready to move from conversation to action",
    "You want learning systems that are equitable and sustainable, not just compliant",
    "Your leadership sees student-centered transformation as a goal, not a checkbox",
    "You're prepared to invest time and participation, not just budget"
  ],
  status: "inferred"
}
```

**Tips:**
- 4-6 items is ideal
- Frame positively (who IS a fit, not who isn't)
- Be specific to their ideal client

---

### 6. Services

Their service offerings/packages.

```typescript
services: {
  label: "How We Work Together",
  headline: "Engagements built around your needs",
  tagline: "From initial assessment through implementation...",
  packages: [
    {
      name: "Assessment & Roadmap",
      timeline: "2–4 Weeks",           // Duration
      description: "A focused engagement to understand...",
      deliverables: [
        "Current state analysis with key findings",
        "Prioritized recommendations",
        "Implementation roadmap with suggested phases"
      ],
      highlight: false                  // Set ONE to true for emphasis
    },
    {
      name: "Design Partnership",
      timeline: "2–3 Months",
      description: "Collaborative work to design...",
      deliverables: [...],
      highlight: true                   // ← Featured package
    }
  ],
  status: "inferred"
}
```

**Generating from unstructured data:**
- If they have defined services, use those
- If not, create logical tiers: Discovery → Design → Implementation
- 3 packages is standard (can be 2-4)

---

### 7. Process ("The Roadmap")

How engagements unfold.

```typescript
process: {
  label: "The Roadmap",
  headline: "From vision to practice",
  steps: [
    {
      num: "01",                    // Step number (string for formatting)
      title: "Discovery",
      description: "Understanding your current context...",
      duration: "1-2 weeks",        // Optional
      focus: "Assessment",          // Optional: one-word focus
      output: "Analysis"            // Optional: deliverable name
    }
  ],
  status: "inferred"
}
```

**Tips:**
- 3-5 steps is ideal
- Step numbers should be zero-padded strings: "01", "02", etc.
- If they describe their process, use it; otherwise create a logical flow

---

### 8. Case Studies ("Selected Work")

Concrete examples of their work.

```typescript
caseStudies: {
  label: "In Practice",
  headline: "Selected Work",
  caseStudies: [
    {
      client: "CompetencyWorks at Aurora Institute",
      industry: "National Field Building",
      year: "2022–2025",
      headline: "Shaping national conversation on competency-based education.",
      challenge: "The competency-based education movement needed...",
      approach: "Led research initiatives, published 50+ articles...",
      outcome: "Established CompetencyWorks as the go-to resource...",
      stat: { 
        value: "50+", 
        label: "Articles Annually" 
      },
      isPlaceholder: false          // Set true if this is a template example
    }
  ],
  status: "inferred"
}
```

**Generating from unstructured data:**
- Extract from resume work history
- Look for measurable outcomes
- If no specific case studies exist, mark as `isPlaceholder: true`

---

### 9. Testimonials

Social proof from clients/colleagues.

```typescript
testimonials: {
  label: "What People Say",
  headline: "From colleagues and collaborators",
  testimonials: [
    {
      quote: "Laurie is a thoughtful educator who always centers students...",
      author: "Tracy Bauer",
      role: "Educators' Residency"
    }
  ],
  status: "inferred"
}
```

**Sources:**
- LinkedIn recommendations
- Website testimonials
- Email quotes (with permission)

---

### 10. Bio ("About")

Professional background and credentials.

```typescript
bio: {
  label: "About",
  headline: "Laurie Gagnon",       // Usually their name
  careerPrimary: [                 // Recent/main career positions
    {
      period: "2025–Present",
      role: "Independent Consultant",
      company: "Laurie Gagnon Consulting, LLC"
    }
  ],
  careerEarlier: [                 // Earlier career (can be empty)
    {
      period: "2012–2018",
      role: "Director of Quality Performance Assessment",
      company: "Center for Collaborative Education"
    }
  ],
  credentials: [
    {
      type: "Graduate",            // Education level
      detail: "MALD, The Fletcher School at Tufts University..."
    }
  ],
  narrativeParagraphs: [           // 2-3 paragraphs about them
    "Laurie Gagnon has spent more than two decades...",
    "Most recently, she led the CompetencyWorks program..."
  ],
  highlights: [                    // Key metrics/achievements
    {
      value: "50+",
      label: "Articles Published Annually",
      context: "Showcasing innovative schools..."
    }
  ],
  photo: "https://...",            // Optional: bio photo URL
  status: "ready"
}
```

---

### 11. FAQ

Common questions (answers can be placeholder).

```typescript
faq: {
  headline: "Common Questions",
  faqs: [
    { 
      question: "What does 'competency-based learning' actually mean?",
      answer: "Optional answer text..."  // Can be undefined
    },
    { 
      question: "Do you work with individual schools or only at the district level?"
      // No answer = placeholder, will show generic response or hide
    }
  ],
  status: "placeholder"
}
```

**Tips:**
- Generate questions based on their specialty
- 5-7 questions is typical
- Answers are optional; can be filled in later

---

### 12. Contact

Call-to-action section.

```typescript
contact: {
  label: "Get in Touch",
  headlineLine1: "Ready to",
  headlineLine2: "talk?",
  body: "Whether you're exploring competency-based approaches...",
  email: "email@example.com",              // Optional
  calendly: "https://calendly.com/...",    // Optional
  linkedin: "https://linkedin.com/in/...", // Optional
  location: "Somerville, Massachusetts",
  availability: "Available remote or in person",  // Optional
  status: "placeholder"
}
```

---

### 13. Metadata

SEO and sharing metadata.

```typescript
metadata: {
  title: "Laurie Gagnon | Education Consultant",
  description: "Partnering with schools, districts, and education organizations...",
  ogImage: "https://..."  // Optional: Open Graph image URL
}
```

---

## Creating a New Consultant File

### Step 1: Create the file

```bash
# Create new file
touch lib/consultant-template/data/firstname-lastname.ts
```

### Step 2: Use the template

```typescript
import { createConsultantData } from "../parser";
import type { ConsultantTemplateData } from "../types";

export const firstnameLastnameData: ConsultantTemplateData = createConsultantData({
  theme: {
    accentColor: "#6366f1",
    fonts: {
      serif: "Playfair Display",
      sans: "SF Pro Display",
    },
  },

  consultant: {
    name: "Firstname Lastname",
    role: "Consultant Title",
    tagline: "One-line value proposition",
    email: "",  // PLACEHOLDER - required before launch
    location: "City, State",
  },

  // ... rest of sections
});
```

### Step 3: Register the consultant

In `lib/consultant-template/registry.ts`:

```typescript
import { firstnameLastnameData } from "./data/firstname-lastname";

export const localConsultants: Record<string, ConsultantTemplateData> = {
  "laurie-gagnon": laurieGagnonData,
  "firstname-lastname": firstnameLastnameData,  // ← Add here
};
```

---

## Best Practices

### 1. Use Comments for Missing Data

```typescript
consultant: {
  name: "Jane Doe",
  email: "",  // PLACEHOLDER - required before launch
  linkedin: "", // TODO: Get from client
}
```

### 2. Mark Inferred Content Appropriately

If you're generating content from a resume or bio:
```typescript
hero: {
  // ...fields...
  status: "inferred"  // Needs client review
}
```

### 3. Use Placeholder Stats Correctly

When you don't have real numbers:
```typescript
stats: [
  { value: 20, suffix: "+", label: "Years Experience", isPlaceholder: false },  // Real
  { value: 0, label: "Clients Served", isPlaceholder: true }  // Needs data
]
```

### 4. Validate Required Fields

Before marking a section as `"ready"`:
- All required fields have real values
- No empty strings in required fields
- `isPlaceholder: true` items have been replaced

### 5. Image URLs

- Use absolute URLs for images
- Prefer CDN-hosted images (Unsplash, Cloudinary, etc.)
- Headshots should be square or portrait aspect ratio
- Bio photos can be wider aspect ratio

### 6. Character Limits (Recommended)

| Field | Recommended Max |
|-------|----------------|
| `tagline` | 80 characters |
| `headline` | 60 characters |
| `description` | 200 characters |
| `testimonial.quote` | 300 characters |
| `narrativeParagraphs` | 500 chars each |

---

## Checklist Before Launch

- [ ] All `status: "placeholder"` sections have been updated
- [ ] No `isPlaceholder: true` items remain in final version
- [ ] Email address is real and working
- [ ] LinkedIn URL is valid
- [ ] All image URLs load correctly
- [ ] Metadata description is unique and SEO-friendly
- [ ] Contact section has at least one contact method

---

## Example: Extracting Data from a Resume

Given this resume excerpt:

> **Jane Smith**
> Senior Strategy Consultant | 15+ years in healthcare technology
> 
> Experience:
> - VP of Strategy, HealthTech Inc (2020-Present)
> - Director of Operations, MedCorp (2015-2020)
> 
> Education:
> - MBA, Stanford Graduate School of Business
> - BS Computer Science, MIT

You would generate:

```typescript
consultant: {
  name: "Jane Smith",
  role: "Senior Strategy Consultant",
  tagline: "15+ years transforming healthcare technology organizations",
  location: "", // TODO: Get from client
},

hero: {
  headlineHave: "technology",
  headlineNeed: "strategy",
  stats: [
    { value: 15, suffix: "+", label: "Years in Healthcare Tech", isPlaceholder: false }
  ],
  status: "inferred"
},

bio: {
  careerPrimary: [
    { period: "2020–Present", role: "VP of Strategy", company: "HealthTech Inc" },
    { period: "2015–2020", role: "Director of Operations", company: "MedCorp" }
  ],
  credentials: [
    { type: "Graduate", detail: "MBA, Stanford Graduate School of Business" },
    { type: "Undergraduate", detail: "BS Computer Science, MIT" }
  ],
  status: "inferred"
}
```

---

## JSON Format for Notion

When storing in Notion's "Homepage v1" field, the entire object is serialized as JSON:

```json
{
  "theme": {
    "accentColor": "#1400ff",
    "fonts": { "serif": "Playfair Display", "sans": "SF Pro Display" }
  },
  "consultant": { ... },
  "hero": { ... },
  ...
}
```

**Important:** 
- The JSON must be valid (no trailing commas, proper quotes)
- Notion rich_text fields have a 2000 character limit per block
- The client will concatenate multiple blocks if needed

