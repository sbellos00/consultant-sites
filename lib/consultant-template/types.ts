// =====================================
// CONSULTANT TEMPLATE DATA TYPES
// =====================================

export type ContentStatus = "ready" | "inferred" | "placeholder";

// =====================================
// META FIELD (AI reasoning)
// =====================================
export interface MetaFull {
  rationale: string;
  alternatives: string[];
  ask: string;
}

/** Short format: string. Full format: object with rationale/alternatives/ask */
export type SectionMeta = string | MetaFull;

// =====================================
// SECTION 1: CONSULTANT INFO
// =====================================
export interface ConsultantInfo {
  name: string;
  role: string;
  tagline: string;
  email?: string;
  phone?: string;
  location: string;
  linkedin?: string;
  calendly?: string;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 2: HERO
// =====================================
export interface HeroStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
}

export interface CredibilityBar {
  logos: string[];
  affiliations: string[];
  isPlaceholder?: boolean;
}

export interface HeroData {
  /**
   * Custom headline - if provided, takes precedence over headlineHave/headlineNeed.
   * Supports {accent}text{/accent} for styling and {br} for line breaks.
   * Example: "I help {accent}nonprofits{/accent} turn data into decisions."
   */
  headline?: string;
  /** @deprecated Use `headline` for new consultants. Kept for backwards compatibility. */
  headlineHave?: string;
  /** @deprecated Use `headline` for new consultants. Kept for backwards compatibility. */
  headlineNeed?: string;
  subtext: string;
  ctaText: string;
  stats: HeroStat[];
  credibilityBar?: CredibilityBar;
  headshot?: string;
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 3: PAIN POINTS (The Gap)
// =====================================
export interface PainPoint {
  label: string;
  text: string;
  iconKeyword: "clock" | "users" | "refresh" | "target" | "chart" | "shield" | "eye" | "cpu";
}

export interface PainPointsData {
  label: string;
  headline: string;
  description: string;
  painPoints: PainPoint[];
  bridge?: string;
  quote: string;
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 4: QUALIFIERS
// =====================================
export interface QualifiersData {
  label: string;
  headline: string;
  description: string;
  items: string[];
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 5: SERVICES
// =====================================
export interface ServicePackage {
  name: string;
  outcome?: string;
  timeline: string;
  description: string;
  deliverables: string[];
  highlight?: boolean;
}

export interface ServicesData {
  label: string;
  headline: string;
  tagline: string;
  packages: ServicePackage[];
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 6: PROCESS (Roadmap)
// =====================================
export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  duration?: string;
  focus?: string;
  output?: string;
}

export interface ProcessData {
  label: string;
  headline: string;
  steps: ProcessStep[];
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 7: CASE STUDIES
// =====================================
export interface CaseStudy {
  client: string;
  industry: string;
  year: string;
  headline: string;
  challenge: string;
  approach: string;
  outcome: string;
  stat: {
    value: string;
    label: string;
  };
  isPlaceholder?: boolean;
}

export interface CaseStudiesData {
  label: string;
  headline: string;
  caseStudies: CaseStudy[];
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 8: TESTIMONIALS
// =====================================
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface TestimonialsData {
  label: string;
  headline: string;
  testimonials: Testimonial[];
  status: ContentStatus;
  _meta?: SectionMeta;
  /** Total LinkedIn recommendations available (may be more than displayed) */
  totalLinkedInCount?: number;
}

// =====================================
// SECTION 9: BIO (About)
// =====================================
export interface CareerItem {
  period: string;
  role: string;
  company: string;
}

export interface Credential {
  type: string;
  detail: string;
}

export interface BioHighlight {
  value: string;
  label: string;
  context?: string;
}

export interface BioData {
  label: string;
  headline: string;
  careerPrimary: CareerItem[];
  careerEarlier: CareerItem[];
  credentials: Credential[];
  narrativeParagraphs: string[];
  highlights: BioHighlight[];
  photo?: string;
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 10: FAQ
// =====================================
export interface FAQItem {
  question: string;
  answer?: string;
}

export interface FAQData {
  headline: string;
  faqs: FAQItem[];
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 11: CONTACT
// =====================================
export interface ContactData {
  label: string;
  headlineLine1: string;
  headlineLine2: string;
  body: string;
  email?: string;
  phone?: string;
  calendly?: string;
  linkedin?: string;
  location: string;
  availability?: string;
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// SECTION 12: PERSONAL NOTE
// =====================================
export interface PersonalNoteData {
  label: string;
  headline: string;
  paragraphs: string[];
  signature: string;
  status: ContentStatus;
  _meta?: SectionMeta;
}

// =====================================
// METADATA
// =====================================
export interface MetaData {
  title: string;
  description: string;
  ogImage?: string;
  _meta?: SectionMeta;
}

// =====================================
// THEME CONFIGURATION
// =====================================

/**
 * Pre-installed serif fonts for headlines/display text.
 * These fonts are loaded in globals.css and guaranteed to work.
 */
export type SerifFont = 
  | "Playfair Display"
  | "Cormorant Garamond"
  | "Newsreader"
  | "Lora"
  | "Crimson Pro";

/**
 * Pre-installed sans-serif fonts for body text.
 * These fonts are loaded in globals.css and guaranteed to work.
 */
export type SansFont = 
  | "SF Pro Display"
  | "Inter"
  | "DM Sans"
  | "Space Grotesk"
  | "Plus Jakarta Sans";

/**
 * Available font options for consultant templates.
 */
export const AVAILABLE_FONTS = {
  serif: [
    "Playfair Display",
    "Cormorant Garamond",
    "Newsreader",
    "Lora",
    "Crimson Pro",
  ] as const,
  sans: [
    "SF Pro Display",
    "Inter",
    "DM Sans",
    "Space Grotesk",
    "Plus Jakarta Sans",
  ] as const,
} as const;

export interface ThemeConfig {
  accentColor: string;
  fonts: {
    serif: SerifFont;
    sans: SansFont;
  };
  _meta?: SectionMeta;
}

// =====================================
// COMPLETE TEMPLATE DATA
// =====================================
export interface ConsultantTemplateData {
  // Theme
  theme: ThemeConfig;

  // Sections
  consultant: ConsultantInfo;
  hero: HeroData;
  painPoints: PainPointsData;
  qualifiers: QualifiersData;
  services: ServicesData;
  process: ProcessData;
  caseStudies: CaseStudiesData;
  testimonials: TestimonialsData;
  bio: BioData;
  personalNote?: PersonalNoteData;
  faq: FAQData;
  contact: ContactData;

  // Metadata
  metadata: MetaData;
}

