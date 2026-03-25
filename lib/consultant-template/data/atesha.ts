import { createConsultantData } from "../parser";
import type { ConsultantTemplateData } from "../types";

export const ateshaData: ConsultantTemplateData = createConsultantData({
  theme: {
    accentColor: "#14b8a6",
    fonts: {
      serif: "Newsreader",
      sans: "Inter",
    },
  },

  consultant: {
    name: "Ateya Qureshi",
    role: "Biotech Operations & Quality Executive",
    tagline:
      "Bridging the gap between business and technology to build scalable, compliant startup teams.",
    email: "",
    location: "Austin, Texas",
    linkedin: "https://linkedin.com/in/ateyaqureshi",
    calendly: "",
  },

  hero: {
    headline:
      "I help {accent}biotech and healthcare startups{/accent} build compliant, scalable operations so they can grow without breaking.",
    subtext:
      "Expertise in Quality (GxP), global team alignment, and operational efficiency for organizations moving from innovation to scale.",
    ctaText: "Let's Talk",
    stats: [
      {
        value: 20,
        prefix: "",
        suffix: "+",
        label: "Years Experience",
        isPlaceholder: false,
      },
      {
        value: 3,
        prefix: "",
        suffix: "",
        label: "Global Regions Managed",
        isPlaceholder: false,
      },
      {
        value: 100,
        prefix: "",
        suffix: "%",
        label: "Compliance Success",
        isPlaceholder: true,
      },
    ],
    credibilityBar: {
      logos: [
        "L7 Informatics",
        "Thomson Reuters",
        "Motorola",
        "Harvard University",
        "Northeastern University",
      ],
      affiliations: ["Masters in Management", "Electrical Engineering"],
      isPlaceholder: false,
    },
    headshot: "",
    status: "inferred",
  },

  painPoints: {
    label: "The Challenge",
    headline: "Scaling innovation is harder than inventing it",
    description:
      "You have the technology, but the operational engine isn't keeping up.",
    painPoints: [
      {
        label: "The Compliance Trap",
        text: "In healthcare and biotech, regulatory requirements (GxP) feel like they are slowing you down, but ignoring them is an existential risk.",
        iconKeyword: "shield",
      },
      {
        label: "The Translation Gap",
        text: "Your business goals and technical realities aren't aligning. Engineers and executives are speaking different languages.",
        iconKeyword: "users",
      },
      {
        label: "Operational Silos",
        text: "As you grow, the 'startup spirit' is replaced by inefficiency. Teams are fragmented across regions or functions, and trust is eroding.",
        iconKeyword: "clock",
      },
    ],
    bridge: "You don't have to choose between speed and quality.",
    quote:
      "My expertise spans quality & compliance in healthcare, business process improvements, and creating productive teams with exceptionally coherent culture.",
    status: "inferred",
  },

  qualifiers: {
    label: "Who I Work With",
    headline: "This might be a fit if...",
    description:
      "I partner with leaders in dynamic startup environments and established tech firms.",
    items: [
      "You're a biotech or healthcare company facing GxP regulatory pressures",
      "You need to scale a cross-functional team without losing your culture",
      "You have global operations (or want to) but lack the management structure",
      "You want to bridge the divide between your engineering and business units",
      "You value mentorship and trust as key performance indicators",
    ],
    status: "inferred",
  },

  bio: {
    label: "About",
    headline: "Ateya Qureshi",
    careerPrimary: [
      {
        period: "Recent",
        role: "Leader / Pioneering Team Member",
        company: "L7 Informatics",
      },
      {
        period: "Previous",
        role: "Management",
        company: "Thomson Reuters",
      },
      {
        period: "Previous",
        role: "Management",
        company: "Motorola",
      },
    ],
    careerEarlier: [],
    credentials: [
      {
        type: "Graduate",
        detail: "Masters in Management, Harvard University",
      },
      {
        type: "Graduate",
        detail: "Electrical Engineering, Northeastern University",
      },
    ],
    narrativeParagraphs: [
      "As an accomplished executive with over 20 years of experience, I operate at the intersection of business strategy and technical execution. My background bridges the gap between Electrical Engineering and Management, allowing me to translate complex technical constraints into successful business outcomes.",
      "I have built and scaled businesses in highly dynamic startup environments—most notably as a pioneering leader at L7 Informatics—as well as at renowned global companies like Thomson Reuters and Motorola. My specific expertise lies in establishing Quality & Compliance frameworks (GxP) that drive revenue rather than hinder it.",
      "Beyond the systems, I believe in the human element of scaling. I have managed cross-functional global teams across Turkey, Eastern Europe, and India, proving that with the right culture of mentorship and trust, you can run high-throughput, efficient teams anywhere in the world.",
    ],
    highlights: [
      {
        value: "20+",
        label: "Years Experience",
        context: "Across Startups and Enterprise",
      },
      {
        value: "3",
        label: "Continents Managed",
        context: "US, Europe, Asia",
      },
    ],
    photo: "",
    status: "inferred",
  },

  services: {
    label: "How We Work Together",
    headline: "From assessment to operational excellence",
    tagline:
      "Whether you need a compliance overhaul or a fractional leader to guide your growth.",
    packages: [
      {
        name: "Operational & Quality Audit",
        outcome: "Identify your regulatory risks and operational bottlenecks",
        timeline: "2–3 Weeks",
        description:
          "A deep dive into your current processes, GxP compliance status, and team structure to uncover what's blocking your growth.",
        deliverables: [
          "Gap Analysis Report",
          "Compliance Risk Assessment",
          "Quick-win recommendations",
        ],
        highlight: false,
      },
      {
        name: "Scale & Compliance System",
        outcome: "Build the infrastructure to grow safely and efficiently",
        timeline: "3–4 Months",
        description:
          "Designing and implementing the business processes and quality systems needed to scale. We bridge the gap between your tech and business teams.",
        deliverables: [
          "GxP Framework Implementation",
          "Cross-functional workflow design",
          "Team structure optimization",
        ],
        highlight: true,
      },
      {
        name: "Fractional Leadership",
        outcome:
          "Senior operational leadership without the full-time headcount",
        timeline: "6+ Months",
        description:
          "Embedded leadership (Interim COO/VP of Quality) to drive organizational change, mentor your team, and execute global strategies.",
        deliverables: [
          "Executive leadership presence",
          "Global team management",
          "Culture & Mentorship program",
        ],
        highlight: false,
      },
    ],
    status: "inferred",
  },

  process: {
    label: "The Approach",
    headline: "Bridging Business & Tech",
    steps: [
      {
        num: "01",
        title: "Assess",
        description:
          "Understand the technical realities and business goals to identify the gap.",
        duration: "1-2 weeks",
        focus: "Discovery",
        output: "Gap Analysis",
      },
      {
        num: "02",
        title: "Design",
        description:
          "Create cost-effective operational strategies that integrate diverse perspectives.",
        duration: "2-4 weeks",
        focus: "Strategy",
        output: "Roadmap",
      },
      {
        num: "03",
        title: "Integrate",
        description:
          "Implement processes while fostering a culture of trust and mentorship.",
        duration: "Ongoing",
        focus: "Implementation",
        output: "Systems",
      },
      {
        num: "04",
        title: "Scale",
        description:
          "Optimize for high-throughput efficiency across global or local teams.",
        duration: "Ongoing",
        focus: "Optimization",
        output: "Growth",
      },
    ],
    status: "inferred",
  },

  testimonials: {
    label: "What People Say",
    headline: "Trusted by teams and technical leaders",
    testimonials: [],
    status: "placeholder",
  },

  caseStudies: {
    label: "In Practice",
    headline: "Selected Impacts",
    caseStudies: [
      {
        client: "L7 Informatics",
        industry: "Biotech / Software",
        year: "Recent",
        headline: "Transformational impact on GxP Quality Success",
        challenge:
          "A dynamic startup environment needing to establish credibility and operational maturity in the life sciences space.",
        approach:
          "Served as a pioneering team member and leader, driving organizational change and bridging business/tech gaps.",
        outcome:
          "Achieved transformational business impact on quality success in GxP environment, customer satisfaction, and revenue growth.",
        stat: {
          value: "Growth",
          label: "Revenue & Quality",
        },
        isPlaceholder: true,
      },
      {
        client: "Global Tech Operations",
        industry: "Technology",
        year: "Previous",
        headline: "High-throughput efficiency across 3 regions",
        challenge:
          "Managing dispersed cross-functional teams across Turkey, Eastern Europe, and India.",
        approach:
          "Implemented cost-effective operational strategies and a culture of mentorship to integrate diverse perspectives.",
        outcome:
          "Successfully ran high-throughput efficient teams with exceptionally coherent team culture.",
        stat: {
          value: "3",
          label: "Regions Unified",
        },
        isPlaceholder: true,
      },
    ],
    status: "inferred",
  },

  personalNote: {
    label: "Philosophy",
    headline: "Why I do this",
    paragraphs: [
      "Throughout my 20+ years in the industry, I've learned that the strongest technology fails without the right culture. My strength lies in my ability to integrate diverse perspectives and create an environment where trust and new ideas thrive.",
      "I strongly believe in the power of mentorship. I have a genuine desire to see others succeed, grow, and contribute to a harmonious, high-functioning team.",
      "If you are looking to bridge the gap between your engineering reality and your business ambition, I'd love to connect.",
    ],
    signature: "Ateya",
    status: "ready",
  },

  faq: {
    headline: "Common Questions",
    faqs: [
      {
        question: "Do you only work with Biotech companies?",
        answer: "",
      },
      {
        question:
          "What is the difference between a consultant and a fractional leader?",
        answer: "",
      },
      {
        question: "Can you help us with GxP audits specifically?",
        answer: "",
      },
      {
        question: "Do you work with remote teams?",
        answer: "",
      },
      {
        question:
          "How do you handle the conflict between engineering speed and compliance?",
        answer: "",
      },
    ],
    status: "placeholder",
  },

  contact: {
    label: "Get in Touch",
    headlineLine1: "Ready to",
    headlineLine2: "scale?",
    body: "Whether you need a quality audit or a long-term operational partner, let's discuss your goals.",
    email: "",
    calendly: "",
    linkedin: "https://linkedin.com/in/ateyaqureshi",
    location: "Austin, Texas",
    availability: "Available for remote and on-site engagements",
    status: "placeholder",
  },

  metadata: {
    title: "Ateya Qureshi | Biotech Quality & Compliance Leader",
    description:
      "Results-Focused Leader in Biotech and Quality & Compliance. 20+ years expertise in building startup teams and scaling operations.",
    ogImage: "",
  },
});
