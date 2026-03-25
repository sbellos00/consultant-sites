# Content Guidelines by Section

## Section 1: Consultant Info

**Can extract:**
- Name, role/title, location, LinkedIn URL from profile header
- Tagline from headline or summary first line

**Cannot extract:**
- Email (never on LinkedIn)
- Calendly/booking link

**Status:** Usually `placeholder` due to missing email

**_meta:** Short format. Note what's missing.

---

## Section 2: Hero

### Headline (SHORT + Subtext Split)

CRITICAL: Headlines must be SHORT (max 6-8 words). Put the full Storybrand message in subtext.

**Headline:** Short, punchy, outcome-focused (max 50 chars)
**Subtext:** Full Storybrand - "I help [target] [solve problem] so they can [outcome]."

Use `{accent}text{/accent}` to style key phrases in headline. Use `{br}` for line breaks.

**Derive from:**
- LinkedIn headline
- First line of About section
- Stated value proposition

**Examples by consultant type:**

| Type | Headline | Subtext |
|------|----------|---------|
| Research/Evaluation | "Turn data into {accent}decisions{/accent}" | "I help nonprofits prove and improve their impact through research and evaluation." |
| Leadership Coach | "Lead with {accent}clarity{/accent}" | "Helping executives navigate complexity and inspire their teams." |
| Strategy | "From vision to {accent}execution{/accent}" | "I help growing organizations turn strategy into measurable results." |
| Operations | "Build systems that {accent}scale{/accent}" | "I help founders create the operational foundation for sustainable growth." |

**BAD - headline too long:**
- "I help {accent}nonprofits{/accent} turn data into decisions that drive impact."

**_meta for hero:** Always full format. Include:
- What LinkedIn content you based it on
- 2 alternative directions (methodology-led vs outcome-led, broad vs narrow)
- One question about positioning

### Stats

| Extractable | How |
|-------------|-----|
| Years of experience | Calculate from earliest role to present |
| Articles/publications | If mentioned with numbers |
| Companies/roles count | Count from experience section |

| Requires client input |
|----------------------|
| Revenue managed |
| Clients served |
| Specific outcomes |

Mark stats as `isPlaceholder: true` if inventing numbers.

### Credibility Bar

Pull from:
- Notable employers (recognizable names)
- Education institutions
- Certifications and licenses
- Professional memberships
- Awards if prominent

Mark `isPlaceholder: true` if inferred—client may want different logos.

---

## Section 3: Pain Points

**Can infer from:**
- Their stated specializations (what they fix = what's broken)
- Industry context (common problems in their sector)
- Language in their summary about challenges they address

**Writing pattern:**
- Label: Catchy 3-4 word name for the problem
- Text: 1-2 sentences describing the pain from client's POV

**Bridge field:**
One sentence that pivots from pain to possibility.
- "It doesn't have to be this way."
- "There's a better path forward."
- "What if your data actually worked for you?"

**Quote source:**
- Pull directly from LinkedIn summary if possible
- Look for philosophy statements or beliefs

**_meta for pain points:** Full format. Key question: are their clients' problems more operational (capacity, bandwidth) or strategic (direction, clarity)?

---

## Section 4: Qualifiers

**Derive from:**
- Industries mentioned in experience
- Types of organizations served
- Scope indicators (startup vs enterprise, local vs national)
- Working style language in summary

**Checklist format:**
Write as "You..." statements that prospects can self-identify with.

**_meta for qualifiers:** Full format. Key question: cast wide net or narrow to sweet spot?

---

## Section 5: Bio

**Can extract:**
- Complete career timeline from Experience
- Education and credentials
- Skills and endorsements

**Narrative writing:**
- Paragraph 1: Scope and positioning (from summary)
- Paragraph 2: Career highlights (from experience)
- Paragraph 3: Philosophy (from summary language)

**Stats:**
Derive from countable achievements:
- Years in field
- Years at notable org
- Publications if numbered
- Teams led if mentioned

**_meta:** Short format. This section is usually ready—just note if photo is missing.

---

## Section 6: Services

**Can structure from:**
- LinkedIn Services section (categories, not packages)
- Stated expertise areas
- Typical consulting progression (assess → design → implement)

**Cannot invent:**
- Specific package names (use functional placeholders)
- Exact timelines (use ranges)
- Pricing
- Proprietary framework names

**Package pattern:**
1. Entry/diagnostic package (shortest)
2. Core engagement (medium, usually highlighted)
3. Extended/embedded partnership (longest)

**Outcome field:**
Each package needs an `outcome`—what changes for them, not what they get.
- Good: "Walk away with a clear 90-day action plan"
- Bad: "Receive a comprehensive report"

**_meta for services:** Full format. Key question: do they have specific service names or keep it flexible?

---

## Section 7: Process

**Can derive from:**
- LinkedIn Services description of their approach
- Common consulting workflows in their industry
- Their stated methodology language

**Default 5-step framework:**
1. Discovery/Assessment
2. Visioning/Strategy
3. Design/Planning
4. Building/Implementation
5. Support/Optimization

Adapt labels to match their language.

**_meta for process:** Full format. Key question: do they have a signature process, or should we simplify/skip? This section is often generic filler.

---

## Section 8: Testimonials

**Can extract:**
- Full quotes from LinkedIn Recommendations
- Author names and titles
- Relationship context

**Limitations:**
- LinkedIn recommendations often come from colleagues, not clients
- May have fewer than 4 needed
- Quality varies

**Writing notes:**
- Use quotes verbatim (these are real)
- Note if testimonials are from colleagues vs clients
- Flag missing slots

**_meta:** Short format. Note how many you have vs how many you need.

---

## Section 9: Case Studies

**Critical limitation:** LinkedIn describes roles, not client outcomes.

**Can extract:**
- Organization names where they worked
- Time periods
- General scope of work

**Cannot extract:**
- Specific client outcomes
- Metrics and results
- Challenge/approach/outcome narratives

**Options:**
1. Mark as `inferred` with role-based drafts (flag heavily)
2. Use "Selected Work" format with org names only
3. Leave as `placeholder` entirely

**_meta for case studies:** Full format. Always ask if they can provide real client outcomes. This is usually the most blocked section.

---

## Section 10: Personal Note

**Can derive from:**
- LinkedIn About section
- Philosophy statements
- "Why I do this work" language
- Career pivot stories

**Writing pattern:**
- Paragraph 1: Origin story or motivation
- Paragraph 2: Philosophy or belief
- Paragraph 3: Invitation to connect

**_meta for personal note:** Full format. Key question: is there a specific moment or story that shaped why they do this work?

---

## Section 11: FAQ

**Cannot generate answers.** Only the consultant knows:
- How they define their approach
- Their actual working style
- Their scope and boundaries
- What makes them different

**Can generate questions:**
- What does [their specialty] mean?
- What does a typical engagement look like?
- Do you work with [scope question]?
- How do you handle [common concern]?
- What makes your approach different?

**_meta:** Short format. Note that answers require client voice.

---

## Section 12: Contact

**Can extract:**
- LinkedIn URL
- Location
- Availability statement (if in Services section)

**Cannot extract:**
- Email (critical blocker)
- Calendly link
- Other social profiles

**_meta:** Short format. Note what's missing (email is always a blocker).

---

## Theme Configuration

### Fonts

**Only use pre-installed fonts:**

| Type | Options |
|------|---------|
| Serif | `Playfair Display`, `Cormorant Garamond`, `Newsreader`, `Lora`, `Crimson Pro` |
| Sans | `SF Pro Display`, `Inter`, `DM Sans`, `Space Grotesk`, `Plus Jakarta Sans` |

**Font pairing by consultant style:**
| Style | Serif | Sans |
|-------|-------|------|
| Classic/Traditional | Playfair Display | SF Pro Display |
| Warm/Approachable | Cormorant Garamond | DM Sans |
| Modern/Editorial | Newsreader | Inter |
| Minimal/Tech | Lora | Space Grotesk |
| Bold/Contemporary | Crimson Pro | Plus Jakarta Sans |

### Accent Color by Industry

| Industry | Hex | Name |
|----------|-----|------|
| Education | `#10b981` | Emerald |
| Finance/Consulting | `#3b82f6` | Blue |
| Healthcare | `#14b8a6` | Teal |
| Creative/Marketing | `#8b5cf6` | Purple |
| Leadership/Executive | `#f59e0b` | Gold |
| Tech/Product | `#6366f1` | Indigo |
| Nonprofit | `#10b981` | Emerald |

---

## _meta Decision Tree

```
Is the content pulled verbatim from LinkedIn?
├─ Yes → Short _meta ("Verbatim from LinkedIn recommendations.")
└─ No → Is there a meaningful choice to be made?
         ├─ Yes → Full _meta with rationale, alternatives, ask
         └─ No → Short _meta explaining what's missing
```

## Status Decision Tree

```
Is the content pulled verbatim from LinkedIn?
├─ Yes → ready
└─ No → Is it reasonably derivable from available data?
         ├─ Yes → inferred (flag for validation)
         └─ No → placeholder (flag as blocker or nice-to-have)
```
