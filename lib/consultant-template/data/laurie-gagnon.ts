import { createConsultantData } from "../parser";
import type { ConsultantTemplateData } from "../types";

export const laurieGagnonData: ConsultantTemplateData = createConsultantData({
  theme: {
    accentColor: "#1400ff",
    fonts: {
      serif: "Playfair Display",
      sans: "SF Pro Display",
    },
  },

  consultant: {
    name: "Laurie Gagnon",
    role: "Education Consultant",
    tagline: "Partnering to design and implement equitable learning systems",
    email: "", // PLACEHOLDER - required before launch
    location: "Somerville, Massachusetts",
    linkedin: "https://linkedin.com/in/laurie-gagnon",
  },

  hero: {
    headlineHave: "vision",
    headlineNeed: "systems",
    subtext:
      "Partnering with schools, districts, and education organizations to design and implement equitable, student-centered learning systems.",
    ctaText: "Let's Talk",
    stats: [
      { value: 20, suffix: "+", label: "Years in Education", isPlaceholder: false },
      { value: 50, suffix: "+", label: "Articles Published Annually", isPlaceholder: false },
      { value: 0, label: "Districts & States Served", isPlaceholder: true },
      { value: 0, label: "Educators Supported", isPlaceholder: true },
    ],
    headshot:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=60",
    status: "inferred",
  },

  painPoints: {
    label: "The Gap",
    headline: "The distance between intention and impact",
    description:
      "Education leaders know where they want to go. The challenge is building systems that actually get you there - equitably, sustainably, and at scale.",
    painPoints: [
      {
        label: "The Vision-Execution Gap",
        text: "Your team is aligned on the destination, but translating vision into classroom-level practice feels overwhelming.",
        iconKeyword: "clock",
      },
      {
        label: "The Capacity Bottleneck",
        text: "Transformation requires educators and leaders to work differently - but building that capacity while running day-to-day operations stretches everyone thin.",
        iconKeyword: "users",
      },
      {
        label: "The Sustainability Question",
        text: "Promising initiatives fade when champions leave or funding shifts. You need systems that outlast any single person.",
        iconKeyword: "refresh",
      },
    ],
    quote:
      "Equitable systems are possible - and they require both clear vision and deep respect for the realities of schools and classrooms.",
    status: "inferred",
  },

  qualifiers: {
    label: "Who I Work With",
    headline: "This might be a fit if...",
    description:
      "I partner with education leaders who are ready to build the systems their vision requires. Here's what that typically looks like.",
    items: [
      "You're a school, district, or education organization ready to move from conversation to action",
      "You want learning systems that are equitable and sustainable, not just compliant",
      "Your leadership sees student-centered transformation as a goal, not a checkbox",
      "You're prepared to invest time and participation, not just budget",
    ],
    status: "inferred",
  },

  services: {
    label: "How We Work Together",
    headline: "Engagements built around your needs",
    tagline: "From initial assessment through implementation, support scaled to where you are.",
    packages: [
      {
        name: "Assessment & Roadmap",
        timeline: "2–4 Weeks",
        description:
          "A focused engagement to understand your current state and chart a path forward. Ideal for teams exploring competency-based approaches or evaluating existing systems.",
        deliverables: [
          "Current state analysis with key findings",
          "Prioritized recommendations",
          "Implementation roadmap with suggested phases",
        ],
        highlight: false,
      },
      {
        name: "Design Partnership",
        timeline: "2–3 Months",
        description:
          "Collaborative work to design the learning systems, assessment structures, or frameworks your team needs. Includes facilitation, iteration, and stakeholder alignment.",
        deliverables: [
          "Custom-designed system or framework documentation",
          "Stakeholder engagement sessions",
          "Adoption guidance and success criteria",
        ],
        highlight: true,
      },
      {
        name: "Implementation Support",
        timeline: "6–12 Months",
        description:
          "Embedded partnership through the change process. Combines strategic advising, educator capacity building, and ongoing coaching to move from design to practice.",
        deliverables: [
          "Professional learning series for educators and leaders",
          "Regular coaching and progress check-ins",
          "Documentation of lessons learned and outcomes",
        ],
        highlight: false,
      },
    ],
    status: "inferred",
  },

  process: {
    label: "The Roadmap",
    headline: "From vision to practice",
    steps: [
      {
        num: "01",
        title: "Discovery",
        description:
          "Understanding your current context, goals, and constraints through conversation and review.",
        duration: "1-2 weeks",
        focus: "Assessment",
        output: "Analysis",
      },
      {
        num: "02",
        title: "Visioning",
        description: "Aligning stakeholders around a clear picture of what success looks like.",
        duration: "2-3 weeks",
        focus: "Alignment",
        output: "Vision Doc",
      },
      {
        num: "03",
        title: "Design",
        description:
          "Co-creating the systems, structures, or frameworks that will get you there.",
        duration: "3-4 weeks",
        focus: "Frameworks",
        output: "Blueprint",
      },
      {
        num: "04",
        title: "Capacity Building",
        description:
          "Equipping educators and leaders with the knowledge and skills to bring the design to life.",
        duration: "4-6 weeks",
        focus: "Training",
        output: "Competencies",
      },
      {
        num: "05",
        title: "Implementation",
        description:
          "Ongoing partnership as you put plans into practice, with coaching and iteration along the way.",
        duration: "Ongoing",
        focus: "Coaching",
        output: "Results",
      },
    ],
    status: "inferred",
  },

  caseStudies: {
    label: "In Practice",
    headline: "Selected Work",
    caseStudies: [
      {
        client: "CompetencyWorks at Aurora Institute",
        industry: "National Field Building",
        year: "2022–2025",
        headline: "Shaping national conversation on competency-based education.",
        challenge:
          "The competency-based education movement needed a central voice to document innovations, share practitioner knowledge, and build connections across states and districts.",
        approach:
          "Led research initiatives, published 50+ articles annually showcasing innovative schools and policies, and convened practitioners to share lessons learned and emerging best practices.",
        outcome:
          "Established CompetencyWorks as the go-to resource for CBE practitioners nationwide. Built lasting connections between state agencies, districts, and school leaders.",
        stat: { value: "50+", label: "Articles Annually" },
        isPlaceholder: true,
      },
      {
        client: "Quality Performance Assessment",
        industry: "Assessment Systems",
        year: "2008–2018",
        headline: "From grant-funded pilot to established program.",
        challenge:
          "Performance assessment was seen as promising but difficult to scale. Schools needed frameworks that were rigorous enough to be credible and practical enough to implement.",
        approach:
          "Designed assessment frameworks, led professional learning for educators, and built the organizational infrastructure to support schools adopting performance-based approaches.",
        outcome:
          "Grew QPA from a grant-funded initiative into an established program serving schools across the region. Created replicable models that outlasted initial funding.",
        stat: { value: "9+", label: "Years Building" },
        isPlaceholder: true,
      },
    ],
    status: "inferred",
  },

  testimonials: {
    label: "What People Say",
    headline: "From colleagues and collaborators",
    testimonials: [
      {
        quote:
          "Laurie is a thoughtful educator who always centers students at the core of her work. She can design competency-based learning models, lead quality professional learning engagements, and coach teachers in high-leverage instructional strategies. When you work with Laurie you always learn, you always feel supported, and you know the work will yield the best results possible.",
        author: "Tracy Bauer",
        role: "Educators' Residency",
      },
      {
        quote:
          "Her strength is in building connections not only between people through genuine and intentional partnerships, but also between ideas and concepts to see the balcony-level view of the education landscape. It was a pleasure reporting to her during my internship with Aurora Institute and I would gladly serve the field under her leadership again.",
        author: "Alyssa Christy",
        role: "State Education Agency Compliance, 619 Coordinator",
      },
    ],
    status: "inferred",
  },

  bio: {
    label: "About",
    headline: "Laurie Gagnon",
    careerPrimary: [
      {
        period: "2025–Present",
        role: "Independent Consultant",
        company: "Laurie Gagnon Consulting, LLC",
      },
      {
        period: "2022–2025",
        role: "CompetencyWorks Program Director",
        company: "Aurora Institute",
      },
      { period: "2018–2022", role: "Educational Designer", company: "reDesign LLC" },
    ],
    careerEarlier: [
      {
        period: "2012–2018",
        role: "Director of Quality Performance Assessment",
        company: "Center for Collaborative Education",
      },
      {
        period: "2008–2012",
        role: "Senior Research Associate",
        company: "Center for Collaborative Education",
      },
      {
        period: "2003–2006",
        role: "High School History Teacher",
        company: "Town of Framingham",
      },
      {
        period: "2001–2003",
        role: "High School History Teacher",
        company: "Boston Public Schools",
      },
    ],
    credentials: [
      {
        type: "Graduate",
        detail:
          "MALD, The Fletcher School at Tufts University - Human Security, Development Economics, Conflict Resolution",
      },
      { type: "Undergraduate", detail: "BA Sociology-Anthropology, Middlebury College" },
      {
        type: "Certificate",
        detail:
          "Nonprofit Management and Leadership, Boston University Questrom School of Business",
      },
    ],
    narrativeParagraphs: [
      "Laurie Gagnon has spent more than two decades working across every level of the education system - as a classroom teacher, researcher, program director, and national field builder. Her work focuses on helping schools, districts, and state agencies design and implement learning systems that are both equitable and sustainable.",
      "Most recently, she led the CompetencyWorks program at Aurora Institute, where she shaped national conversation around competency-based education through research, publications, and practitioner convenings. Before that, she spent four years at reDesign LLC coaching educators and leaders in learner-centered practice, and nearly a decade at the Center for Collaborative Education building the Quality Performance Assessment model from a grant-funded initiative into an established program.",
      "Her approach is grounded in the belief that systems change requires both clear vision and deep respect for the realities of schools and classrooms. She partners with leaders who are ready to move beyond conversation and into action.",
    ],
    highlights: [
      {
        value: "50+",
        label: "Articles Published Annually",
        context:
          "Showcasing innovative schools, policies, and practices in competency-based education at Aurora Institute.",
      },
      {
        value: "9+",
        label: "Years Leading QPA",
        context:
          "From grant-funded initiative to established program at Center for Collaborative Education.",
      },
    ],
    status: "ready",
  },

  faq: {
    headline: "Common Questions",
    faqs: [
      { question: "What does 'competency-based learning' actually mean?" },
      { question: "Do you work with individual schools or only at the district/state level?" },
      { question: "What does a typical engagement look like?" },
      { question: "How do you handle ongoing support after an engagement ends?" },
      { question: "What makes your approach different from other education consultants?" },
    ],
    status: "placeholder",
  },

  contact: {
    label: "Get in Touch",
    headlineLine1: "Ready to",
    headlineLine2: "talk?",
    body: "Whether you're exploring competency-based approaches for the first time or ready to scale what's working, I'd welcome the conversation.",
    linkedin: "https://linkedin.com/in/laurie-gagnon",
    location: "Somerville, Massachusetts",
    availability: "Available remote or in person",
    status: "placeholder",
  },

  metadata: {
    title: "Laurie Gagnon | Education Consultant",
    description:
      "Partnering with schools, districts, and education organizations to design and implement equitable, competency-based learning systems. 20+ years of experience in K-12 transformation.",
  },
});

