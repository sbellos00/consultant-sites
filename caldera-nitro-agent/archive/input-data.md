# Input Data Reference

This document describes the LinkedIn data structure received via Notion and how to map it to the consultant website JSON.

---

## Data Source

LinkedIn profile data scraped and stored in Notion database. Each record is a consultant prospect.

**Key characteristic:** Nested data (experiences, educations, recommendations, etc.) comes as **JSON strings** that must be parsed before use.

---

## Field Categories

### 1. Basic Identity (Direct Use)

| Notion Field | Type | Maps To | Notes |
|--------------|------|---------|-------|
| `Name` | text | `consultant.name` | Full name with credentials |
| `First Name` | text | `personalNote.signature` | For first-name sign-offs |
| `Last Name` | text | — | Usually includes credentials (PhD, etc.) |
| `headline` | text | Headline derivation | LinkedIn headline, good for positioning |
| `addressWithCountry` | text | `consultant.location` | "City, State Country" format |
| `linkedinPublicUrl` | url | `consultant.linkedin` | Clean LinkedIn URL |

### 2. Current Role

| Notion Field | Type | Maps To | Notes |
|--------------|------|---------|-------|
| `Job Title` | select | `consultant.role` | Current title |
| `Company Name` | select | Company for credibilityBar | Often "Self-Employed" variants |
| `Company Description` | text | Services derivation | Often contains service offerings |
| `Title Description` | text | Services derivation | Same as Company Description usually |
| `Months In Position` | number | — | How long as independent |
| `currentJobDuration` | text | — | Human-readable ("11 mos") |

### 3. Profile Content

| Notion Field | Type | Maps To | Notes |
|--------------|------|---------|-------|
| `about` | text | `personalNote`, `bio.narrativeParagraphs` | LinkedIn About section (best source for voice) |
| `Summary` | text | Same as `about` | Often identical |

### 4. Images

| Notion Field | Type | Maps To | Notes |
|--------------|------|---------|-------|
| `Profile Image Url` | url | `hero.headshot`, `bio.photo` | Standard resolution |
| `profilePicHighQuality` | url | Preferred for headshot | 800x800, use this one |

### 5. Stats (Direct Use)

| Notion Field | Type | Maps To | Notes |
|--------------|------|---------|-------|
| `totalExperienceYears` | number | `hero.stats[].value` | Years in workforce |
| `firstRoleYear` | number | — | Can calculate career span |
| `totalRecommendationsReceived` | number | — | Count for "X recommendations" stat |
| `Current Positions Count` | number | — | Usually 1 for consultants |

### 6. Flags

| Notion Field | Type | Use |
|--------------|------|-----|
| `isPremium` | checkbox | — |
| `isCreator` | checkbox | May indicate active LinkedIn presence |
| `isJobSeeker` | checkbox | May not be pure consultant |
| `isRetired` | checkbox | Flag for review |

### 7. Contact (Usually Empty)

| Notion Field | Type | Notes |
|--------------|------|-------|
| `email` | email | Rarely populated — always a blocker |
| `mobileNumber` | text | Rarely populated |

---

## JSON String Fields (Require Parsing)

These fields contain stringified JSON arrays. Parse before use.

### `experiences`

```json
[
  {
    "companyName": "DaynaMar Consulting",
    "title": "Independent Consultant",
    "jobDescription": "I help mission-driven organizations...",
    "jobStartedOn": "2-2025",
    "jobEndedOn": null,
    "jobStillWorking": true,
    "jobLocation": "Winter Garden, Florida",
    "companyWebsite": "http://...",
    "companyIndustry": "Non-profit Organizations",
    "logo": "https://..."
  }
]
```

**Maps to:**
- `bio.careerPrimary` / `bio.careerEarlier`
- `hero.credibilityBar.logos` (notable company names)
- Case study scaffolding (with `isPlaceholder: true`)

**Extraction rules:**
- Sort by `jobStartedOn` descending
- Current role = `jobStillWorking: true`
- Primary career = last 3-4 roles
- Earlier career = older roles, condensed

---

### `educations`

```json
[
  {
    "title": "Cornell University",
    "subtitle": "Certificate, Diversity, Equity, and Inclusion",
    "period": { "startedOn": { "year": 0 }, "endedOn": { "year": 2023 } },
    "logo": "https://..."
  }
]
```

**Maps to:**
- `bio.credentials`
- `hero.credibilityBar.affiliations` (institution names)

**Credential type mapping:**
| Contains | Type |
|----------|------|
| "Ph.D.", "Doctor" | `Graduate` |
| "Master", "M.S.", "M.A.", "MBA" | `Graduate` |
| "B.S.", "B.A.", "Bachelor" | `Undergraduate` |
| "Certificate" | `Certificate` |

---

### `recommendationsReceived`

```json
[
  {
    "name": "Marisel Sanchez Ph.D",
    "subtitle": "Market Intelligence Specialist...",
    "date": "May 2, 2025",
    "context": "Marisel worked with Dayna L. but they were at different companies",
    "description": "I highly recommend Dayna as a mentor...",
    "url": "https://linkedin.com/in/..."
  }
]
```

**Maps to:**
- `testimonials.testimonials[]`

**Extraction rules:**
- `quote` = `description` (verbatim)
- `author` = `name`
- `role` = `subtitle`
- Status = `ready` (real quotes)
- Note if from colleague vs. client (check `context`)

---

### `recommendations` (Given)

Recommendations this person wrote for others. **Not used directly** but indicates:
- Active LinkedIn presence
- Professional network quality

---

### `skills`

```json
[
  { "title": "Data-Driven Decision-Making" },
  { "title": "Strategic Program Leadership" }
]
```

**Maps to:**
- Pain point derivation (inverse of skills = problems they solve)
- Qualifier language
- Service description keywords

---

### `publications`

```json
[
  {
    "title": "Assessing Key STEM Identity Constructs...",
    "source": "2024 CoNECD Conference",
    "summary": "This paper contributes to...",
    "url": "https://..."
  }
]
```

**Maps to:**
- `bio.highlights` (e.g., "8 Publications")
- Credibility indicators
- Case study scaffolding (academic work)

---

### `licenseAndCertificates`

```json
[
  {
    "title": "Certification Name",
    "issuer": "Issuing Organization",
    "date": "2023"
  }
]
```

**Maps to:**
- `bio.credentials` (type: `Certificate` or `License`)
- `hero.credibilityBar.affiliations`

---

### `languages`

```json
[
  { "name": "English", "proficiency": "Native or bilingual" },
  { "name": "Spanish", "proficiency": "Native or bilingual" }
]
```

**Maps to:**
- Qualifier if multilingual practice
- Personal note context

---

### `volunteerAndAwards`

Usually empty array. If populated:
- Awards → `bio.highlights`
- Volunteer → Personal note, values alignment

---

## Field Reliability Matrix

| Field | Reliability | Notes |
|-------|-------------|-------|
| Name, location | ✅ High | Direct use |
| headline | ✅ High | Good for positioning |
| about | ✅ High | Best source for voice/philosophy |
| experiences | ✅ High | Core career data |
| educations | ✅ High | Credentials |
| recommendationsReceived | ✅ High | Real testimonials |
| totalExperienceYears | ✅ High | Calculated stat |
| skills | ⚠️ Medium | LinkedIn skills often generic |
| publications | ⚠️ Medium | May be incomplete |
| Company Description | ⚠️ Medium | Sometimes boilerplate |
| email | ❌ Low | Almost never populated |
| mobileNumber | ❌ Low | Almost never populated |

---

## Mapping Summary

| Website Section | Primary Source Fields |
|-----------------|----------------------|
| `consultant` | Name, Job Title, headline, addressWithCountry, linkedinPublicUrl |
| `hero.headline` | headline, about, Company Description |
| `hero.stats` | totalExperienceYears, publications count, recommendations count |
| `hero.credibilityBar` | experiences (company names), educations (institutions) |
| `painPoints` | Inverse of skills, about section problems mentioned |
| `qualifiers` | experiences (industries), about (who they serve) |
| `bio` | experiences, educations, about |
| `services` | Company Description, Title Description, about |
| `testimonials` | recommendationsReceived |
| `caseStudies` | experiences (with `isPlaceholder: true`) |
| `personalNote` | about, First Name |

---

## Parsing Template

```javascript
// Parse JSON string fields
const experiences = JSON.parse(record.experiences || '[]');
const educations = JSON.parse(record.educations || '[]');
const recommendations = JSON.parse(record.recommendationsReceived || '[]');
const skills = JSON.parse(record.skills || '[]');
const publications = JSON.parse(record.publications || '[]');

// Sort experiences by date (most recent first)
const sortedExperiences = experiences.sort((a, b) => {
  const dateA = new Date(a.jobStartedOn);
  const dateB = new Date(b.jobStartedOn);
  return dateB - dateA;
});

// Extract current role
const currentRole = sortedExperiences.find(e => e.jobStillWorking);

// Extract notable employers for credibility bar
const notableEmployers = sortedExperiences
  .filter(e => e.companyName && !e.companyName.includes('Self-Employed'))
  .map(e => e.companyName)
  .slice(0, 4);

// Extract institutions for credibility bar
const institutions = educations
  .map(e => e.title)
  .slice(0, 3);
```

---

## Red Flags to Watch

| Condition | Implication |
|-----------|-------------|
| `isJobSeeker: true` | May not be committed to consulting |
| `isRetired: true` | Verify still active |
| `Months In Position < 3` | Very new to consulting |
| `totalRecommendationsReceived: 0` | No testimonials available |
| Empty `about` | No voice/philosophy to pull from |
| `Company Name` = corporate (not self-employed) | May not be independent consultant |

---

## Data Quality Checklist

Before generating JSON, verify:

- [ ] `about` field has content (needed for personalNote, voice)
- [ ] `experiences` parses correctly
- [ ] At least 1 recommendation in `recommendationsReceived`
- [ ] `profilePicHighQuality` URL is valid
- [ ] `headline` exists for positioning
- [ ] Location is parseable (City, State format)
