import { createConsultantData } from "../parser";
import type { ConsultantTemplateData } from "../types";

export const alexStettinskiData: ConsultantTemplateData = createConsultantData({
  theme: {
    accentColor: "#3b82f6",
    fonts: {
      serif: "Playfair Display",
      sans: "SF Pro Display",
    },
  },

  consultant: {
    name: "Alex Stettinski",
    role: "Strategic Planning & Nonprofit Advisory",
    tagline:
      "Helping boards and executives navigate transitions, align stakeholders, and position for growth",
    email: "",
    phone: "310-293-0779",
    location: "San Jose, California",
    linkedin: "https://linkedin.com/in/alex-stettinski-5512668",
    calendly: "",
  },

  hero: {
    headline:
      "I help {accent}nonprofit boards and executives{/accent} navigate complex transitions and emerge stronger.",
    subtext:
      "Strategic planning, stakeholder alignment, and organizational effectiveness for mission-driven leaders ready to move forward with clarity.",
    ctaText: "Let's Talk",
    stats: [
      {
        value: 16,
        suffix: "+",
        label: "Years Leading Organizations",
        isPlaceholder: false,
      },
      {
        value: 8,
        prefix: "$",
        suffix: "M",
        label: "Largest Budget Managed",
        isPlaceholder: false,
      },
      {
        value: 5,
        suffix: "",
        label: "Executive Roles",
        isPlaceholder: false,
      },
    ],
    credibilityBar: {
      logos: [
        "San Jose Downtown Association",
        "Downtown Reno Partnership",
        "Beverly Hills Chamber of Commerce",
      ],
      affiliations: ["CDME (Destinations International)", "UC Berkeley"],
      isPlaceholder: true,
    },
    headshot:
      "https://media.licdn.com/dms/image/v2/D5603AQHEARzCdY77ag/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1707600599345",
    status: "inferred",
  },

  painPoints: {
    label: "The Challenge",
    headline: "Transitions don't have to mean turbulence",
    description:
      "Leadership changes, strategic pivots, and stakeholder misalignment can stall even the strongest organizations. But they don't have to.",
    painPoints: [
      {
        label: "Leadership Vacuum",
        text: "A founder or long-tenured leader is leaving, and the organization isn't ready. Institutional knowledge walks out the door, and momentum stalls.",
        iconKeyword: "users",
      },
      {
        label: "Stakeholder Drift",
        text: "Board members, funders, and staff are pulling in different directions. Meetings end without decisions. Strategic plans gather dust.",
        iconKeyword: "target",
      },
      {
        label: "Positioning Fog",
        text: "You know you do important work, but you can't articulate it clearly to funders, partners, or the public. Your brand doesn't match your impact.",
        iconKeyword: "refresh",
      },
    ],
    bridge: "There's a way through—with the right guidance.",
    quote:
      "I build organizations, strengthen public–private partnerships, and lead teams through periods of recovery, growth, and reinvention.",
    status: "inferred",
  },

  qualifiers: {
    label: "Who I Work With",
    headline: "This might be a fit if...",
    description:
      "I work with boards and executive leaders navigating pivotal moments.",
    items: [
      "You're a nonprofit, BID, or civic organization facing a leadership transition",
      "Your board needs alignment before you can move forward on strategy",
      "You're launching something new—a foundation, a district, an initiative—and need structure",
      "You want a strategic partner, not just a facilitator who runs a retreat and disappears",
      "You're ready to make decisions, not just have conversations",
    ],
    status: "inferred",
  },

  bio: {
    label: "About",
    headline: "Alex Stettinski",
    careerPrimary: [
      {
        period: "2025–Present",
        role: "Independent Consultant",
        company: "Strategic Planning & Nonprofit Advisory",
      },
      {
        period: "2022–2025",
        role: "Chief Executive Officer",
        company: "San Jose Downtown Association",
      },
      {
        period: "2018–2022",
        role: "Executive Director",
        company: "Downtown Reno Partnership",
      },
    ],
    careerEarlier: [
      {
        period: "2015–2016",
        role: "COO / Interim CEO",
        company: "Visit West Hollywood",
      },
      {
        period: "2011–2015",
        role: "Executive Director",
        company: "Beverly Hills Chamber of Commerce",
      },
      {
        period: "2008–2011",
        role: "Director of Marketing & Communications",
        company: "Downtown Center BID (Los Angeles)",
      },
      {
        period: "2001–2007",
        role: "Executive Director",
        company: "Avenues of Art & Design BID",
      },
    ],
    credentials: [
      {
        type: "Certificate",
        detail:
          "CDME — Certified Destination Management Executive, Destinations International",
      },
      {
        type: "Graduate",
        detail: "University of California, Berkeley / PSR",
      },
      {
        type: "Undergraduate",
        detail: "University of Goettingen, Germany",
      },
    ],
    narrativeParagraphs: [
      "Alex Stettinski is a place-management and economic development executive with 16+ years of experience transforming districts in complex urban environments. His career spans founding and leading Business Improvement Districts, turning around chambers of commerce, and steering organizations through leadership transitions and post-pandemic recovery.",
      "Most recently, as CEO of the San Jose Downtown Association, Alex led the organization through its first leadership transition in 34 years, managing an $8M budget and advancing stakeholder engagement across one of the West Coast's most competitive markets. Before that, he founded the Downtown Reno Partnership, launching an award-winning clean & safe program and an innovative homeless outreach initiative that reshaped perceptions of the urban core.",
      "His approach is grounded in coalition-building, operational excellence, and a belief that vibrant, equitable downtowns don't happen by accident—they're built through intentional partnerships and clear strategy.",
    ],
    highlights: [
      {
        value: "$8M",
        label: "Budget Managed (SJDA)",
        context: "Across PBID, BID, Foundation, and Development Corporation",
      },
      {
        value: "34",
        label: "Years of Founder Leadership",
        context: "Successfully transitioned SJDA after founder's tenure",
      },
    ],
    photo:
      "https://media.licdn.com/dms/image/v2/D5603AQHEARzCdY77ag/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1707600599345",
    status: "ready",
  },

  services: {
    label: "How We Work Together",
    headline: "Engagements built around pivotal moments",
    tagline:
      "Whether you're navigating a transition, launching something new, or realigning your organization, I meet you where you are.",
    packages: [
      {
        name: "Strategic Assessment",
        outcome:
          "Walk away with clarity on where you are and a prioritized path forward",
        timeline: "2–4 Weeks",
        description:
          "A focused diagnostic to understand your current state—stakeholder alignment, governance health, market positioning—and identify the highest-leverage moves.",
        deliverables: [
          "Stakeholder interviews and synthesis",
          "Current state assessment",
          "Prioritized recommendations with suggested sequencing",
        ],
        highlight: false,
      },
      {
        name: "Transition Partnership",
        outcome:
          "Navigate your leadership change with momentum instead of turbulence",
        timeline: "3–6 Months",
        description:
          "Hands-on support through executive transitions, board realignments, or organizational pivots. Includes strategic planning, stakeholder facilitation, and interim advisory as needed.",
        deliverables: [
          "Transition roadmap and timeline",
          "Board and stakeholder alignment sessions",
          "Strategic plan refresh or development",
          "Ongoing advisory through implementation",
        ],
        highlight: true,
      },
      {
        name: "Launch Advisory",
        outcome:
          "Start your new initiative with the structure and strategy to succeed",
        timeline: "2–4 Months",
        description:
          "For organizations launching a new BID, foundation, or major initiative. From governance design to market positioning to stakeholder buy-in.",
        deliverables: [
          "Governance structure and bylaws guidance",
          "Market positioning and messaging framework",
          "Stakeholder engagement strategy",
          "Launch roadmap",
        ],
        highlight: false,
      },
    ],
    status: "inferred",
  },

  process: {
    label: "The Approach",
    headline: "Structured but not rigid",
    steps: [
      {
        num: "01",
        title: "Listen",
        description:
          "Understand your context, constraints, and aspirations through stakeholder conversations and document review.",
        duration: "1–2 weeks",
        focus: "Discovery",
        output: "Situation brief",
      },
      {
        num: "02",
        title: "Align",
        description:
          "Bring key stakeholders together around shared priorities and a realistic path forward.",
        duration: "2–3 weeks",
        focus: "Facilitation",
        output: "Aligned priorities",
      },
      {
        num: "03",
        title: "Design",
        description:
          "Develop the strategy, structure, or plan that fits your organization's capacity and ambition.",
        duration: "2–4 weeks",
        focus: "Strategy",
        output: "Strategic plan",
      },
      {
        num: "04",
        title: "Support",
        description:
          "Stay engaged through implementation—coaching, troubleshooting, and adjusting as reality unfolds.",
        duration: "Ongoing",
        focus: "Advisory",
        output: "Momentum",
      },
    ],
    status: "inferred",
  },

  testimonials: {
    label: "What People Say",
    headline: "From colleagues and partners",
    testimonials: [],
    status: "placeholder",
  },

  caseStudies: {
    label: "In Practice",
    headline: "Selected Work",
    caseStudies: [
      {
        client: "San Jose Downtown Association",
        industry: "Business Improvement District",
        year: "2022–2025",
        headline:
          "First leadership transition in 34 years—without losing momentum",
        challenge:
          "The organization needed to transition from 34 years of founder leadership while maintaining stakeholder confidence and operational continuity.",
        approach:
          "Led organizational realignment, deepened stakeholder engagement, identified $400k in new revenue, and advanced a downtown redevelopment plan with community leaders.",
        outcome:
          "Successful transition with strengthened public-private partnerships and expanded budget.",
        stat: {
          value: "$8M",
          label: "Budget Managed",
        },
        isPlaceholder: true,
      },
      {
        client: "Downtown Reno Partnership",
        industry: "Business Improvement District",
        year: "2018–2022",
        headline: "From startup BID to award-winning downtown transformation",
        challenge:
          "Reno's downtown needed a new organization to address economic development, public safety, and perception challenges.",
        approach:
          "Founded and led the BID from scratch, developed 3-year strategic plan, created homeless outreach initiative, and built 28-member ambassador team.",
        outcome:
          "Established $4.5M annual operation, launched award-winning programs, contributed to conception of 600+ bed shelter.",
        stat: {
          value: "$4.5M",
          label: "Annual Budget Built",
        },
        isPlaceholder: true,
      },
      {
        client: "Beverly Hills Chamber of Commerce",
        industry: "Chamber of Commerce",
        year: "2011–2015",
        headline: "Turnaround: from $400k deficit to doubled revenue",
        challenge:
          "The Chamber faced a significant annual deficit, disengaged board, and weakened city relationships.",
        approach:
          "Developed 3-year strategic plan, re-engaged 38-member board, reestablished city partnerships, and introduced new programs including broker roundtables and NYC attraction mission.",
        outcome:
          "Eliminated $400k deficit, increased membership and sponsorship revenue by 100%, secured most comprehensive Economic Development contracts to date.",
        stat: {
          value: "100%",
          label: "Revenue Increase",
        },
        isPlaceholder: true,
      },
    ],
    status: "inferred",
  },

  personalNote: {
    label: "Why I Do This",
    headline: "A note from Alex",
    paragraphs: [
      "I've spent my career building organizations—sometimes from scratch, sometimes through turnarounds, always through transitions. What I've learned is that the hardest moments for an organization are often the most important: the founder stepping back, the strategy that's no longer working, the stakeholders who've lost alignment.",
      "Those moments don't have to be crises. With the right guidance, they can be inflection points—opportunities to emerge clearer, stronger, and more focused than before.",
      "If you're navigating one of those moments, I'd welcome the conversation.",
    ],
    signature: "Alex",
    status: "inferred",
  },

  faq: {
    headline: "Common Questions",
    faqs: [
      {
        question: "Do you only work with BIDs and downtown organizations?",
        answer: "",
      },
      {
        question: "What does a typical engagement look like?",
        answer: "",
      },
      {
        question: "Are you available for interim executive roles?",
        answer: "",
      },
      {
        question:
          "How do you handle board facilitation when there's conflict?",
        answer: "",
      },
      {
        question: "What's your availability for new projects?",
        answer: "",
      },
    ],
    status: "placeholder",
  },

  contact: {
    label: "Get in Touch",
    headlineLine1: "Ready to",
    headlineLine2: "talk?",
    body: "Whether you're navigating a transition, launching something new, or just thinking through what's next—I'd welcome the conversation.",
    email: "",
    phone: "310-293-0779",
    calendly: "",
    linkedin: "https://linkedin.com/in/alex-stettinski-5512668",
    location: "San Jose, California",
    availability: "Available for select engagements",
    status: "placeholder",
  },

  metadata: {
    title: "Alex Stettinski | Strategic Planning & Nonprofit Advisory",
    description:
      "Helping nonprofit boards and executives navigate transitions, align stakeholders, and position for growth. 16+ years leading BIDs, chambers, and civic organizations.",
    ogImage: "",
  },
});
