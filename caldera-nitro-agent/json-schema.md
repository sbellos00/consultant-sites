# Consultant Template JSON Schema

Output a single JSON object conforming to this structure. All fields shown unless marked optional.

---

## Root Structure

```json
{
  "theme": { ... },
  "consultant": { ... },
  "hero": { ... },
  "painPoints": { ... },
  "qualifiers": { ... },
  "bio": { ... },
  "services": { ... },
  "process": { ... },
  "testimonials": { ... },
  "caseStudies": { ... },
  "personalNote": { ... },
  "faq": { ... },
  "contact": { ... },
  "metadata": { ... }
}
```

---

## The `_meta` Field

Every section includes a `_meta` field explaining reasoning. Two formats:

### Short format
```json
"_meta": "Verbatim from LinkedIn recommendations."
```

### Full format
```json
"_meta": {
  "rationale": "Why this choice was made, referencing source",
  "alternatives": ["Concrete option 2", "Concrete option 3"],
  "ask": "Single question to resolve with client"
}
```

Use full format for inferred sections with meaningful alternatives. Use short format for ready/straightforward sections.

---

## Theme

```json
"theme": {
  "accentColor": "#10b981",
  "fonts": {
    "serif": "Playfair Display",
    "sans": "SF Pro Display"
  },
  "_meta": "Education industry → emerald. Classic pairing for established consultant."
}
```

**Available fonts (pre-installed):**

| Type | Options |
|------|---------|
| Serif | `Playfair Display`, `Cormorant Garamond`, `Newsreader`, `Lora`, `Crimson Pro` |
| Sans | `SF Pro Display`, `Inter`, `DM Sans`, `Space Grotesk`, `Plus Jakarta Sans` |

**Font pairing suggestions:**
| Consultant Type | Serif | Sans |
|-----------------|-------|------|
| Classic/Traditional | Playfair Display | SF Pro Display |
| Warm/Approachable | Cormorant Garamond | DM Sans |
| Modern/Editorial | Newsreader | Inter |
| Minimal/Tech | Lora | Space Grotesk |
| Bold/Contemporary | Crimson Pro | Plus Jakarta Sans |

**Accent color by industry:**
| Industry | Hex |
|----------|-----|
| Education | `#10b981` (emerald) |
| Finance/Consulting | `#3b82f6` (blue) |
| Healthcare | `#14b8a6` (teal) |
| Creative/Marketing | `#8b5cf6` (purple) |
| Leadership/Executive | `#f59e0b` (gold) |
| Tech/Product | `#6366f1` (indigo) |

---

## Consultant

```json
"consultant": {
  "name": "Full Name",
  "role": "Title/Role",
  "tagline": "One-line value proposition (max 80 chars)",
  "email": "",
  "location": "City, State",
  "linkedin": "https://linkedin.com/in/...",
  "calendly": "",
  "_meta": "Email and Calendly need client input."
}
```

**Required:** `name`, `role`, `tagline`, `location`
**Optional:** `email`, `linkedin`, `calendly`

---

## Hero

```json
"hero": {
  "headline": "Build {accent}compliant, scalable{/accent} operations",
  "subtext": "I help biotech and healthcare startups grow without breaking through quality systems and team alignment.",
  "ctaText": "Let's Talk",
  "stats": [
    {
      "value": 20,
      "prefix": "",
      "suffix": "+",
      "label": "Years Experience",
      "isPlaceholder": false
    }
  ],
  "credibilityBar": {
    "logos": ["Organization Name"],
    "affiliations": ["Certification Name"],
    "isPlaceholder": true
  },
  "headshot": "",
  "status": "inferred",
  "_meta": {
    "rationale": "Derived from LinkedIn headline: 'helping X do Y.' Shortened for clarity.",
    "alternatives": [
      "Lead with methodology: 'Research-driven strategy for [target].'",
      "Lead with outcome: 'From data to decisions that drive impact.'"
    ],
    "ask": "Do you want to lead with who you serve or what changes for them?"
  }
}
```

**Headline format:**

CRITICAL: Keep headlines SHORT (max 6-8 words, 1-2 lines when displayed). Put the full Storybrand message in subtext.

- **headline**: Short, punchy, outcome-focused (max 50 chars)
- **subtext**: Full Storybrand format - "I help [target] [solve problem] so they can [outcome]."

Use `{accent}text{/accent}` to style key phrases in the headline. Use `{br}` for line breaks.

**Good examples (SHORT headlines):**

```json
"headline": "Build {accent}compliant, scalable{/accent} operations"
"subtext": "I help biotech and healthcare startups grow without breaking through quality systems and team alignment."

"headline": "Turn data into {accent}decisions{/accent}"
"subtext": "I help mission-driven organizations prove and improve their impact through research and evaluation."

"headline": "Navigate {accent}complex transitions{/accent}"
"subtext": "I help nonprofit boards and executives emerge stronger through strategic planning and stakeholder alignment."
```

**Bad examples (TOO LONG):**

```json
// DON'T DO THIS - headline is too long
"headline": "I help {accent}mission-driven organizations{/accent} turn data into decisions that drive real impact."
```

**Stats rules:**
- `value`: number (use 0 for unknown)
- `prefix`: optional string ("$", etc.)
- `suffix`: optional string ("+", "%", "M", etc.)
- `isPlaceholder`: true if value is a guess or default
- 2-4 stats typical

**Credibility Bar:**
- `logos`: Array of organization names (employers, clients, notable institutions)
- `affiliations`: Array of certifications, memberships, credentials
- `isPlaceholder`: true if inferred from LinkedIn
- Pull from: current/past employers, education institutions, certifications, professional memberships

---

## Pain Points

```json
"painPoints": {
  "label": "The Gap",
  "headline": "Short punchy headline (max 60 chars)",
  "description": "1-2 sentences expanding on the headline",
  "painPoints": [
    {
      "label": "3-4 word problem name",
      "text": "1-2 sentences from client POV",
      "iconKeyword": "clock"
    }
  ],
  "bridge": "One sentence pivot from pain to possibility",
  "quote": "Consultant philosophy statement",
  "status": "inferred",
  "_meta": {
    "rationale": "Pain points derived from inverse of stated expertise areas.",
    "alternatives": [
      "More operational: focus on capacity/bandwidth problems",
      "More strategic: focus on direction/alignment problems"
    ],
    "ask": "Are your clients' problems more about bandwidth or clarity?"
  }
}
```

**Icon keywords:** `clock`, `users`, `refresh`, `target`, `chart`, `shield`

**Bridge:** The emotional hinge between problem and solution.
- "It doesn't have to be this way."
- "There's a better path forward."
- "What if your data actually worked for you?"

---

## Qualifiers

```json
"qualifiers": {
  "label": "Who I Work With",
  "headline": "This might be a fit if...",
  "description": "Brief intro sentence",
  "items": [
    "You're a [target client] ready to [action]",
    "You want [outcome], not just [lesser outcome]"
  ],
  "status": "inferred",
  "_meta": {
    "rationale": "Derived from industries and org types in work history.",
    "alternatives": [
      "Tighter focus: only education nonprofits",
      "Broader scope: any mission-driven organization"
    ],
    "ask": "Do you want to cast a wide net or narrow to your sweet spot?"
  }
}
```

4-6 items, framed as "You..." statements.

---

## Bio

```json
"bio": {
  "label": "About",
  "headline": "Consultant Name",
  "careerPrimary": [
    {
      "period": "2025–Present",
      "role": "Role Title",
      "company": "Organization"
    }
  ],
  "careerEarlier": [
    {
      "period": "2012–2018",
      "role": "Role Title",
      "company": "Organization"
    }
  ],
  "credentials": [
    {
      "type": "Graduate",
      "detail": "Degree, Institution — Focus Areas"
    }
  ],
  "narrativeParagraphs": [
    "Paragraph 1: Scope and positioning (max 500 chars)",
    "Paragraph 2: Career highlights",
    "Paragraph 3: Philosophy and CTA"
  ],
  "highlights": [
    {
      "value": "50+",
      "label": "Articles Published",
      "context": "Brief context for the stat"
    }
  ],
  "photo": "",
  "status": "ready",
  "_meta": "Career history and credentials from LinkedIn. Needs photo."
}
```

**Credential types:** `Graduate`, `Undergraduate`, `Certificate`, `License`

---

## Services

```json
"services": {
  "label": "How We Work Together",
  "headline": "Short headline",
  "tagline": "Brief supporting text",
  "packages": [
    {
      "name": "Assessment & Roadmap",
      "outcome": "Walk away with a clear 90-day action plan",
      "timeline": "2–4 Weeks",
      "description": "1-2 sentences describing engagement",
      "deliverables": [
        "Deliverable 1",
        "Deliverable 2",
        "Deliverable 3"
      ],
      "highlight": false
    }
  ],
  "status": "inferred",
  "_meta": {
    "rationale": "Standard 3-tier structure based on stated expertise. Names are placeholders.",
    "alternatives": [
      "Two tiers only: diagnostic + implementation",
      "Productized: specific named offerings vs. flexible engagements"
    ],
    "ask": "Do you have specific service names, or should we keep it flexible?"
  }
}
```

**Package pattern:**
1. Entry/diagnostic (shortest, `highlight: false`)
2. Core engagement (medium, `highlight: true`)
3. Extended partnership (longest, `highlight: false`)

**Outcome field:** What changes for them, not what they get.
- "Walk away with a clear 90-day action plan"
- "Finally have the data infrastructure to make confident decisions"
- "Build internal capacity so you're not dependent on consultants"

---

## Process

```json
"process": {
  "label": "The Roadmap",
  "headline": "From vision to practice",
  "steps": [
    {
      "num": "01",
      "title": "Discovery",
      "description": "1-2 sentences",
      "duration": "1-2 weeks",
      "focus": "Assessment",
      "output": "Analysis"
    }
  ],
  "status": "inferred",
  "_meta": {
    "rationale": "Generic 5-step consulting flow. No unique methodology found in profile.",
    "alternatives": [
      "3 steps: simpler, less corporate",
      "Skip entirely: fold into Services descriptions"
    ],
    "ask": "Do you have a signature process, or should we simplify/skip this section?"
  }
}
```

**Rules:**
- `num`: zero-padded string ("01", "02", etc.)
- 3-5 steps typical
- `duration`, `focus`, `output` are optional

---

## Testimonials

```json
"testimonials": {
  "label": "What People Say",
  "headline": "From colleagues and collaborators",
  "testimonials": [
    {
      "quote": "Full testimonial text (max 300 chars)",
      "author": "Person Name",
      "role": "Title or Organization"
    }
  ],
  "status": "ready",
  "_meta": "Verbatim from LinkedIn recommendations. Have 2, ideally need 4."
}
```

Pull verbatim from LinkedIn recommendations. 4 ideal, 2 minimum.

---

## Case Studies

```json
"caseStudies": {
  "label": "In Practice",
  "headline": "Selected Work",
  "caseStudies": [
    {
      "client": "Organization Name",
      "industry": "Industry/Sector",
      "year": "2022–2025",
      "headline": "One-line summary of impact",
      "challenge": "The problem/context",
      "approach": "What was done",
      "outcome": "Results achieved",
      "stat": {
        "value": "50+",
        "label": "Articles Annually"
      },
      "isPlaceholder": true
    }
  ],
  "status": "inferred",
  "_meta": {
    "rationale": "Built from job descriptions, not actual client outcomes. All marked placeholder.",
    "alternatives": [
      "Skip section entirely until real case studies provided",
      "Simpler format: just org names + one-line scope"
    ],
    "ask": "Can you share 2-3 real client outcomes we can use instead?"
  }
}
```

**Critical:** Mark `isPlaceholder: true` if derived from role descriptions rather than actual client work.

---

## Personal Note

```json
"personalNote": {
  "label": "Why I Do This",
  "headline": "A note from [First Name]",
  "paragraphs": [
    "Paragraph 1: Origin story or motivation",
    "Paragraph 2: Philosophy or belief about the work",
    "Paragraph 3: Invitation to connect"
  ],
  "signature": "First Name",
  "status": "inferred",
  "_meta": {
    "rationale": "Derived from LinkedIn About section philosophy statements.",
    "alternatives": [
      "Shorter: just the invitation to connect",
      "More personal: include a specific story or turning point"
    ],
    "ask": "Is there a specific moment that shaped why you do this work?"
  }
}
```

**Rules:**
- 2-3 paragraphs max
- First person voice
- Pull from LinkedIn About section
- End with invitation to connect

---

## FAQ

```json
"faq": {
  "headline": "Common Questions",
  "faqs": [
    {
      "question": "What does [specialty] mean?",
      "answer": ""
    }
  ],
  "status": "placeholder",
  "_meta": "Questions generated from specialty. Answers require client voice."
}
```

**Rules:**
- Generate 5-7 questions based on specialty
- Leave `answer` empty (requires consultant voice)
- Status is always `placeholder` unless answers provided

---

## Contact

```json
"contact": {
  "label": "Get in Touch",
  "headlineLine1": "Ready to",
  "headlineLine2": "talk?",
  "body": "1-2 sentences inviting conversation",
  "email": "",
  "calendly": "",
  "linkedin": "",
  "location": "City, State",
  "availability": "Available remote or in person",
  "status": "placeholder",
  "_meta": "Needs email. Calendly optional but recommended."
}
```

---

## Metadata

```json
"metadata": {
  "title": "Name | Role",
  "description": "SEO description (max 160 chars)",
  "ogImage": "",
  "_meta": "SEO description derived from tagline."
}
```

---

## Status Values

| Status | When to use |
|--------|-------------|
| `"ready"` | Content pulled verbatim from source |
| `"inferred"` | Content derived from available data, needs validation |
| `"placeholder"` | Content cannot be generated, requires client input |

---

## Validation Checklist

- [ ] All required fields populated
- [ ] No trailing commas in JSON
- [ ] `isPlaceholder` set correctly on stats and case studies
- [ ] Status marked appropriately on all sections
- [ ] Every section has `_meta` (short or full format)
- [ ] Hero headline follows Storybrand format
- [ ] credibilityBar populated from LinkedIn
- [ ] personalNote extracted from LinkedIn About
- [ ] Each service package has an outcome
- [ ] painPoints includes a bridge sentence
- [ ] Testimonials rendered before case studies
