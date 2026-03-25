# Example: Laurie Gagnon JSON

Complete JSON output demonstrating proper structure, `_meta` commentary, and status marking.

**Source:** LinkedIn profile
**Industry:** Education → Emerald accent
**Headline format:** Storybrand ("I help [target] [solve problem]...")

---

## Generated JSON

```json
{
  "theme": {
    "accentColor": "#10b981",
    "fonts": {
      "serif": "Playfair Display",
      "sans": "SF Pro Display"
    },
    "_meta": "Education industry → emerald. Classic pairing for established consultant."
  },

  "consultant": {
    "name": "Laurie Gagnon",
    "role": "Education Consultant",
    "tagline": "Partnering to design and implement equitable learning systems",
    "email": "",
    "location": "Somerville, Massachusetts",
    "linkedin": "https://linkedin.com/in/laurie-gagnon",
    "calendly": "",
    "_meta": "Email and Calendly need client input."
  },

  "hero": {
    "headline": "I help {accent}schools and districts{/accent} design learning systems that are equitable, student-centered, and built to last.",
    "subtext": "From competency-based frameworks to performance assessment, I partner with education leaders ready to move from vision to practice.",
    "ctaText": "Let's Talk",
    "stats": [
      {
        "value": 20,
        "suffix": "+",
        "label": "Years in Education",
        "isPlaceholder": false
      },
      {
        "value": 50,
        "suffix": "+",
        "label": "Articles Published Annually",
        "isPlaceholder": false
      },
      {
        "value": 0,
        "label": "Districts Served",
        "isPlaceholder": true
      }
    ],
    "credibilityBar": {
      "logos": ["Aurora Institute", "Center for Collaborative Education", "reDesign LLC"],
      "affiliations": ["The Fletcher School at Tufts", "Middlebury College"],
      "isPlaceholder": true
    },
    "headshot": "",
    "status": "inferred",
    "_meta": {
      "rationale": "Derived from LinkedIn headline 'Partnering to design and implement equitable, student-centered learning systems.' Reframed as Storybrand.",
      "alternatives": [
        "Methodology-led: 'Competency-based learning that actually works.'",
        "Outcome-led: 'From vision to practice in K-12 transformation.'"
      ],
      "ask": "Do you want to lead with who you serve (schools/districts) or what you do (competency-based, equity)?"
    }
  },

  "painPoints": {
    "label": "The Gap",
    "headline": "The distance between intention and impact",
    "description": "Education leaders know where they want to go. The challenge is building systems that actually get you there.",
    "painPoints": [
      {
        "label": "Vision Without Traction",
        "text": "Your team is aligned on the destination, but translating vision into classroom-level practice feels overwhelming.",
        "iconKeyword": "target"
      },
      {
        "label": "Capacity Stretched Thin",
        "text": "Transformation requires working differently, but building that capacity while running day-to-day operations stretches everyone thin.",
        "iconKeyword": "users"
      },
      {
        "label": "Initiatives That Fade",
        "text": "Promising programs disappear when champions leave or funding shifts. You need systems that outlast any single person.",
        "iconKeyword": "refresh"
      }
    ],
    "bridge": "It doesn't have to be this way.",
    "quote": "Equitable systems are possible, and they require both clear vision and deep respect for the realities of schools and classrooms.",
    "status": "inferred",
    "_meta": {
      "rationale": "Pain points derived from inverse of stated expertise (systems design, sustainability, capacity building).",
      "alternatives": [
        "More tactical: focus on assessment, grading, reporting challenges",
        "More strategic: focus on board alignment, community buy-in"
      ],
      "ask": "Are your clients' biggest blockers internal (capacity) or external (stakeholder alignment)?"
    }
  },

  "qualifiers": {
    "label": "Who I Work With",
    "headline": "This might be a fit if...",
    "description": "I partner with education leaders who are ready to build the systems their vision requires.",
    "items": [
      "You're a school, district, or education organization ready to move from conversation to action",
      "You want learning systems that are equitable and sustainable, not just compliant",
      "Your leadership sees student-centered transformation as a priority, not a checkbox",
      "You're prepared to invest time and participation, not just budget"
    ],
    "status": "inferred",
    "_meta": {
      "rationale": "Derived from org types in work history (schools, districts, state agencies, national orgs).",
      "alternatives": [
        "Narrower: only districts with 5,000+ students",
        "Broader: include EdTech companies and foundations"
      ],
      "ask": "Is there a minimum org size or type you prefer to work with?"
    }
  },

  "bio": {
    "label": "About",
    "headline": "Laurie Gagnon",
    "careerPrimary": [
      {
        "period": "2025–Present",
        "role": "Independent Consultant",
        "company": "Laurie Gagnon Consulting, LLC"
      },
      {
        "period": "2022–2025",
        "role": "CompetencyWorks Program Director",
        "company": "Aurora Institute"
      },
      {
        "period": "2018–2022",
        "role": "Educational Designer",
        "company": "reDesign LLC"
      }
    ],
    "careerEarlier": [
      {
        "period": "2012–2018",
        "role": "Director of Quality Performance Assessment",
        "company": "Center for Collaborative Education"
      },
      {
        "period": "2008–2012",
        "role": "Senior Research Associate",
        "company": "Center for Collaborative Education"
      },
      {
        "period": "2001–2006",
        "role": "High School History Teacher",
        "company": "Boston Public Schools / Framingham"
      }
    ],
    "credentials": [
      {
        "type": "Graduate",
        "detail": "MALD, The Fletcher School at Tufts University"
      },
      {
        "type": "Undergraduate",
        "detail": "BA Sociology-Anthropology, Middlebury College"
      },
      {
        "type": "Certificate",
        "detail": "Nonprofit Management and Leadership, Boston University"
      }
    ],
    "narrativeParagraphs": [
      "Laurie Gagnon has spent more than two decades working across every level of the education system: classroom teacher, researcher, program director, and national field builder. Her work focuses on helping schools, districts, and state agencies design learning systems that are equitable, student-centered, and built to last.",
      "Most recently, she led the CompetencyWorks program at Aurora Institute, shaping national conversation around competency-based education through research, publications, and practitioner convenings. Before that, she spent four years at reDesign LLC coaching educators in learner-centered practice, and nearly a decade at the Center for Collaborative Education building the Quality Performance Assessment model from a pilot into an established program.",
      "Her approach is grounded in the belief that systems change requires both clear vision and deep respect for the realities of schools and classrooms."
    ],
    "highlights": [
      {
        "value": "50+",
        "label": "Articles Published Annually",
        "context": "Showcasing innovative schools and policies at Aurora Institute"
      },
      {
        "value": "9+",
        "label": "Years Leading QPA",
        "context": "From pilot to established program at CCE"
      }
    ],
    "photo": "",
    "status": "ready",
    "_meta": "Career history and credentials from LinkedIn. Needs photo."
  },

  "services": {
    "label": "How We Work Together",
    "headline": "Engagements built around your needs",
    "tagline": "From initial assessment through implementation, support scaled to where you are.",
    "packages": [
      {
        "name": "Assessment & Roadmap",
        "outcome": "Walk away with a clear picture of where you are and a prioritized path forward",
        "timeline": "2–4 Weeks",
        "description": "A focused engagement to understand your current state and chart a path forward. Ideal for teams exploring competency-based approaches or evaluating existing systems.",
        "deliverables": [
          "Current state analysis with key findings",
          "Prioritized recommendations",
          "Implementation roadmap with suggested phases"
        ],
        "highlight": false
      },
      {
        "name": "Design Partnership",
        "outcome": "A custom-designed system your team understands and owns",
        "timeline": "2–3 Months",
        "description": "Collaborative work to design the learning systems, assessment structures, or frameworks your team needs. Includes facilitation, iteration, and stakeholder alignment.",
        "deliverables": [
          "Custom-designed system or framework documentation",
          "Stakeholder engagement sessions",
          "Adoption guidance and success criteria"
        ],
        "highlight": true
      },
      {
        "name": "Implementation Support",
        "outcome": "Real change in classrooms, not just plans on paper",
        "timeline": "6–12 Months",
        "description": "Embedded partnership through the change process. Combines strategic advising, educator capacity building, and ongoing coaching.",
        "deliverables": [
          "Professional learning series for educators and leaders",
          "Regular coaching and progress check-ins",
          "Documentation of lessons learned and outcomes"
        ],
        "highlight": false
      }
    ],
    "status": "inferred",
    "_meta": {
      "rationale": "Standard 3-tier structure based on stated expertise (assessment, design, implementation). Package names are functional placeholders.",
      "alternatives": [
        "Two tiers only: skip the middle 'Design Partnership'",
        "Named offerings: 'The CBE Audit', 'The Systems Sprint', etc."
      ],
      "ask": "Do you have specific names for your services, or keep it flexible?"
    }
  },

  "process": {
    "label": "The Roadmap",
    "headline": "From vision to practice",
    "steps": [
      {
        "num": "01",
        "title": "Discovery",
        "description": "Understanding your current context, goals, and constraints through conversation and review.",
        "duration": "1-2 weeks",
        "focus": "Assessment",
        "output": "Analysis"
      },
      {
        "num": "02",
        "title": "Visioning",
        "description": "Aligning stakeholders around a clear picture of what success looks like.",
        "duration": "2-3 weeks",
        "focus": "Alignment",
        "output": "Vision Doc"
      },
      {
        "num": "03",
        "title": "Design",
        "description": "Co-creating the systems, structures, or frameworks that will get you there.",
        "duration": "3-4 weeks",
        "focus": "Frameworks",
        "output": "Blueprint"
      },
      {
        "num": "04",
        "title": "Capacity Building",
        "description": "Equipping educators and leaders with the knowledge and skills to bring the design to life.",
        "duration": "4-6 weeks",
        "focus": "Training",
        "output": "Competencies"
      },
      {
        "num": "05",
        "title": "Implementation",
        "description": "Ongoing partnership as you put plans into practice, with coaching and iteration.",
        "duration": "Ongoing",
        "focus": "Coaching",
        "output": "Results"
      }
    ],
    "status": "inferred",
    "_meta": {
      "rationale": "Generic 5-step consulting flow. No unique methodology found in LinkedIn profile.",
      "alternatives": [
        "3 steps: Discovery → Design → Deliver (simpler)",
        "Skip entirely: fold approach into Services descriptions"
      ],
      "ask": "Do you have a signature process worth featuring, or should we simplify/skip this?"
    }
  },

  "testimonials": {
    "label": "What People Say",
    "headline": "From colleagues and collaborators",
    "testimonials": [
      {
        "quote": "Laurie is a thoughtful educator who always centers students at the core of her work. She can design competency-based learning models, lead quality professional learning engagements, and coach teachers in high-leverage instructional strategies. When you work with Laurie you always learn, you always feel supported, and you know the work will yield the best results possible.",
        "author": "Tracy Bauer",
        "role": "Educators' Residency"
      },
      {
        "quote": "Her strength is in building connections not only between people through genuine and intentional partnerships, but also between ideas and concepts to see the balcony-level view of the education landscape. It was a pleasure reporting to her during my internship with Aurora Institute and I would gladly serve the field under her leadership again.",
        "author": "Alyssa Christy",
        "role": "State Education Agency Compliance"
      }
    ],
    "status": "ready",
    "_meta": "Verbatim from LinkedIn recommendations. Have 2, ideally need 2 more (preferably from clients, not colleagues)."
  },

  "caseStudies": {
    "label": "In Practice",
    "headline": "Selected Work",
    "caseStudies": [
      {
        "client": "CompetencyWorks at Aurora Institute",
        "industry": "National Field Building",
        "year": "2022–2025",
        "headline": "Shaping national conversation on competency-based education",
        "challenge": "The competency-based education movement needed a central voice to document innovations and build connections across states and districts.",
        "approach": "Led research initiatives, published 50+ articles annually, and convened practitioners to share lessons learned.",
        "outcome": "Established CompetencyWorks as the go-to resource for CBE practitioners nationwide.",
        "stat": {
          "value": "50+",
          "label": "Articles Annually"
        },
        "isPlaceholder": true
      },
      {
        "client": "Quality Performance Assessment",
        "industry": "Assessment Systems",
        "year": "2008–2018",
        "headline": "From grant-funded pilot to established program",
        "challenge": "Performance assessment was seen as promising but difficult to scale.",
        "approach": "Designed assessment frameworks, led professional learning, and built organizational infrastructure.",
        "outcome": "Grew QPA from a pilot into an established program serving schools across the region.",
        "stat": {
          "value": "9+",
          "label": "Years Building"
        },
        "isPlaceholder": true
      }
    ],
    "status": "inferred",
    "_meta": {
      "rationale": "Built from job descriptions at Aurora and CCE—these are roles, not client engagements. All marked placeholder.",
      "alternatives": [
        "Skip section until real client case studies provided",
        "Simpler 'Selected Work' format: just org names + scope"
      ],
      "ask": "Can you share 2-3 actual client outcomes with permission to use?"
    }
  },

  "personalNote": {
    "label": "Why I Do This",
    "headline": "A note from Laurie",
    "paragraphs": [
      "I've spent my career at the intersection of policy and practice—from teaching high school history in Boston to shaping national conversations about what learning can look like.",
      "What drives me is a simple belief: every student deserves a system designed for their success, not one they have to survive despite. That means building with educators, not around them. It means respecting the complexity of schools while holding onto ambitious visions for change.",
      "If you're ready to move from conversation to action, I'd welcome the chance to think alongside you."
    ],
    "signature": "Laurie",
    "status": "inferred",
    "_meta": {
      "rationale": "Derived from LinkedIn About section philosophy and career arc (teacher → researcher → national leader).",
      "alternatives": [
        "Shorter: just the invitation paragraph",
        "More specific: include a story from the classroom that shaped her approach"
      ],
      "ask": "Is there a specific moment or student that shaped why you do this work?"
    }
  },

  "faq": {
    "headline": "Common Questions",
    "faqs": [
      {
        "question": "What does 'competency-based learning' actually mean?",
        "answer": ""
      },
      {
        "question": "Do you work with individual schools or only at the district/state level?",
        "answer": ""
      },
      {
        "question": "What does a typical engagement look like?",
        "answer": ""
      },
      {
        "question": "How do you handle ongoing support after an engagement ends?",
        "answer": ""
      },
      {
        "question": "What makes your approach different from other education consultants?",
        "answer": ""
      }
    ],
    "status": "placeholder",
    "_meta": "Questions generated from specialty. Answers require client voice."
  },

  "contact": {
    "label": "Get in Touch",
    "headlineLine1": "Ready to",
    "headlineLine2": "talk?",
    "body": "Whether you're exploring competency-based approaches for the first time or ready to scale what's working, I'd welcome the conversation.",
    "email": "",
    "calendly": "",
    "linkedin": "https://linkedin.com/in/laurie-gagnon",
    "location": "Somerville, Massachusetts",
    "availability": "Available remote or in person",
    "status": "placeholder",
    "_meta": "Needs email. Calendly optional but recommended."
  },

  "metadata": {
    "title": "Laurie Gagnon | Education Consultant",
    "description": "Partnering with schools, districts, and education organizations to design equitable, competency-based learning systems. 20+ years in K-12 transformation.",
    "ogImage": "",
    "_meta": "SEO description derived from tagline + years experience."
  }
}
```

---

## Build Status Summary

| Section | Status | Key Decision |
|---------|--------|--------------|
| consultant | placeholder | Missing email |
| hero | inferred | Lead with audience or methodology? |
| painPoints | inferred | Internal vs external blockers? |
| qualifiers | inferred | Narrow to specific org size/type? |
| bio | ready | Needs photo |
| services | inferred | Named offerings or flexible? |
| process | inferred | Keep, simplify, or skip? |
| testimonials | ready | Have 2, need 2 more |
| caseStudies | inferred | Need real client outcomes |
| personalNote | inferred | Add specific origin story? |
| faq | placeholder | Needs answers |
| contact | placeholder | Missing email |

**Blockers for launch:**
1. Email address
2. Headshot photo
3. FAQ answers

**Client Meeting Agenda:**
1. **Headline direction:** Lead with who you serve (schools/districts) or what you do (competency-based, equity)?
2. **Pain points:** Are clients' biggest blockers internal (capacity) or external (stakeholder buy-in)?
3. **Services:** Do you have specific service names, or keep it flexible?
4. **Process:** Do you have a signature methodology worth featuring, or simplify/skip?
5. **Case studies:** Can you share 2-3 real client outcomes we can use?
6. **Personal note:** Is there a specific moment that shaped why you do this work?

**Nice to have:**
- 2 additional testimonials (from clients, not colleagues)
- Real case study metrics
- Stats for districts/educators served
- Calendly link
