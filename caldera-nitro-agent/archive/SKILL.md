---
name: consultant-brief-json
description: Generate structured JSON data for independent consultant websites from LinkedIn profiles. Use when building consultant websites for Caldera Agency clients or when processing LinkedIn PDFs to create website content. Outputs JSON that maps directly to the ConsultantTemplateData TypeScript interface.
---

# Consultant Website JSON Generator

Transform LinkedIn profile data into structured JSON ready for the consultant website template.

## Output Format

**Output a single JSON object** conforming to the schema in [references/json-schema.md](references/json-schema.md).

Do not output markdown briefs. Do not wrap in prose. Just the JSON.

## Workflow

1. **Parse inputs** — LinkedIn data from Notion (see [references/input-data.md](references/input-data.md))
2. **Extract data** — Career history, credentials, positioning, testimonials
3. **Generate JSON** — Fill all sections with `_meta` commentary
4. **Append summary** — After the JSON, list blockers and client meeting agenda

## Required Inputs

Input is a Notion database record with scraped LinkedIn data. See [references/input-data.md](references/input-data.md) for full field documentation.

| Field Category | Key Fields | Reliability |
|----------------|------------|-------------|
| Identity | Name, headline, addressWithCountry, linkedinPublicUrl | ✅ High |
| Current Role | Job Title, Company Name, Company Description | ✅ High |
| Profile Content | about, Summary | ✅ High |
| Career Data | experiences (JSON string) | ✅ High |
| Education | educations (JSON string) | ✅ High |
| Testimonials | recommendationsReceived (JSON string) | ✅ High |
| Stats | totalExperienceYears, firstRoleYear | ✅ High |
| Contact | email, mobileNumber | ❌ Usually empty |

**Critical:** Nested fields (experiences, educations, recommendations, skills, publications) are **JSON strings** that must be parsed.

## Section Status

Every section has a `status` field:

| Status | When to use |
|--------|-------------|
| `"ready"` | Content pulled verbatim from source |
| `"inferred"` | Content derived from available data, needs validation |
| `"placeholder"` | Content cannot be generated, requires client input |

## The `_meta` Field

Every section gets a `_meta` field explaining the reasoning. Two formats:

### Short format (for ready/simple sections)

```json
"_meta": "Verbatim from LinkedIn recommendations."
```

Use when:
- Content is pulled directly from source
- No real alternatives exist
- Section is straightforward

### Full format (for inferred sections)

```json
"_meta": {
  "rationale": "Why this specific choice was made",
  "alternatives": ["Option 2", "Option 3"],
  "ask": "Single question to resolve in client meeting"
}
```

Use when:
- Content is inferred and needs validation
- Multiple valid approaches exist
- Client input would meaningfully change direction

### `_meta` Writing Rules

**rationale:** One sentence. What you based the choice on. Reference specific LinkedIn content.
- Good: "Derived from LinkedIn headline: 'helping nonprofits measure what matters.'"
- Bad: "Based on their overall profile and experience."

**alternatives:** 2-3 concrete options, not vague variations.
- Good: `["Lead with methodology: 'Research-driven strategy for social impact.'", "Lead with outcome: 'Prove your impact. Grow your funding.'"]`
- Bad: `["Could be shorter", "Could be longer"]`

**ask:** One question that unlocks a decision. Not a checklist.
- Good: "Do you want to attract all nonprofits or narrow to education specifically?"
- Bad: "Does this look right?"

## Placeholder Items

Stats and case studies have an `isPlaceholder` field:
- `isPlaceholder: false` — Real data from source
- `isPlaceholder: true` — Invented or unknown, needs real data

Stats with `value: 0` and `isPlaceholder: true` may not render.

## Key Extraction Rules

See [references/content-guidelines.md](references/content-guidelines.md) for:
- What can be extracted directly from LinkedIn
- What can be reasonably inferred
- What requires client input
- Accent color by industry

### Quick Reference

**Can extract:** Name, role, location, LinkedIn URL, career history, credentials, testimonial quotes

**Can infer:** Headline, pain points, qualifiers, services structure, bridge statement, personal note

**Cannot extract:** Email, Calendly, real case study outcomes, FAQ answers, specific metrics not mentioned

### Fonts

Only use pre-installed fonts:
- **Serif:** Playfair Display, Cormorant Garamond, Newsreader, Lora, Crimson Pro
- **Sans:** SF Pro Display, Inter, DM Sans, Space Grotesk, Plus Jakarta Sans

Default pairing: `Playfair Display` + `SF Pro Display`

### Headline Format

Use Storybrand structure: "I help [target] [solve problem] so they can [outcome]."

Use `{accent}text{/accent}` to style key phrases. Use `{br}` for line breaks.

**Examples:**
```json
"headline": "I help {accent}mission-driven organizations{/accent} turn data into decisions."
"headline": "Helping {accent}education nonprofits{/accent} prove and improve their impact."
```

## Reference Files

| File | Purpose |
|------|---------|
| [references/input-data.md](references/input-data.md) | LinkedIn/Notion field mapping and parsing |
| [references/json-schema.md](references/json-schema.md) | Output JSON structure and field definitions |
| [references/content-guidelines.md](references/content-guidelines.md) | What to extract, infer, or leave as placeholder |
| [references/example-laurie-gagnon.md](references/example-laurie-gagnon.md) | Complete example with `_meta` commentary |

## Principles

**Show your work.** Every inferred choice needs a `_meta` explaining why. The client meeting is where we validate—give the team what they need to run it.

**Offer real alternatives.** Not "could be different" but concrete other directions. If there's genuinely only one option, use short `_meta`.

**One question per section.** The `ask` field is for the single most important decision. Don't dump a checklist.

**Don't invent specifics.** If LinkedIn doesn't mention specific metrics, frameworks, or outcomes, don't create them. Use abstract, defensible language.

**Mark status honestly.** Every inferred section needs validation. Every placeholder needs client input. Never mark "ready" if actually inferred.

**Preserve authentic voice.** Use the consultant's actual language from their LinkedIn summary for quotes and philosophy statements.

## Output Structure

```
{
  "theme": { ..., "_meta": "..." },
  "consultant": { ..., "_meta": "..." },
  "hero": { ..., "_meta": { ... } },
  "painPoints": { ..., "_meta": { ... } },
  "qualifiers": { ..., "_meta": { ... } },
  "bio": { ..., "_meta": "..." },
  "services": { ..., "_meta": { ... } },
  "process": { ..., "_meta": { ... } },
  "testimonials": { ..., "_meta": "..." },
  "caseStudies": { ..., "_meta": { ... } },
  "personalNote": { ..., "_meta": { ... } },
  "faq": { ..., "_meta": "..." },
  "contact": { ..., "_meta": "..." },
  "metadata": { ..., "_meta": "..." }
}

---

## Build Status

| Section | Status | Key Decision |
|---------|--------|--------------|
| ... | ... | ... |

**Blockers for launch:**
1. ...

**Client Meeting Agenda:**
1. ...
```
