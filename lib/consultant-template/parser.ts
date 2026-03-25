import type {
  ConsultantTemplateData,
  ContentStatus,
  HeroStat,
  PainPoint,
  ServicePackage,
  ProcessStep,
  CaseStudy,
  Testimonial,
  CareerItem,
  Credential,
  BioHighlight,
  FAQItem,
  ThemeConfig,
  SerifFont,
  SansFont,
} from "./types";
import { AVAILABLE_FONTS } from "./types";

// =====================================
// MARKDOWN PARSER FOR CONSULTANT TEMPLATE
// =====================================

/**
 * Parses a consultant brief markdown file into structured template data.
 * The markdown format follows the structure defined in laurie-gagnon.md
 */
export function parseConsultantMarkdown(markdown: string): ConsultantTemplateData {
  const sections = splitIntoSections(markdown);

  return {
    theme: parseTheme(sections),
    consultant: parseConsultantInfo(sections),
    hero: parseHero(sections),
    painPoints: parsePainPoints(sections),
    qualifiers: parseQualifiers(sections),
    services: parseServices(sections),
    process: parseProcess(sections),
    caseStudies: parseCaseStudies(sections),
    testimonials: parseTestimonials(sections),
    bio: parseBio(sections),
    faq: parseFAQ(sections),
    contact: parseContact(sections),
    metadata: parseMetadata(sections),
  };
}

// =====================================
// HELPER FUNCTIONS
// =====================================

function splitIntoSections(markdown: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const sectionRegex = /## SECTION (\d+): ([^\n]+)\n([\s\S]*?)(?=## SECTION \d+:|## METADATA|## BUILD SUMMARY|$)/g;

  // Parse header section (before first ## SECTION)
  const headerMatch = markdown.match(/^([\s\S]*?)(?=## SECTION)/);
  if (headerMatch) {
    sections["HEADER"] = headerMatch[1];
  }

  let match;
  while ((match = sectionRegex.exec(markdown)) !== null) {
    const sectionName = match[2].trim();
    sections[sectionName] = match[3];
  }

  // Parse metadata section
  const metadataMatch = markdown.match(/## METADATA\n([\s\S]*?)(?=## BUILD SUMMARY|$)/);
  if (metadataMatch) {
    sections["METADATA"] = metadataMatch[1];
  }

  return sections;
}

function extractCodeBlock(content: string): string {
  // Extract content from code blocks (backticks)
  const match = content.match(/`([^`]+)`/);
  return match ? match[1].trim() : "";
}

function extractMultilineCodeBlock(content: string): string {
  // Extract content from triple backtick code blocks
  const match = content.match(/```[\s\S]*?\n([\s\S]*?)```/);
  return match ? match[1].trim() : "";
}

function parseYamlLikeBlock(block: string): Record<string, string> {
  const result: Record<string, string> = {};
  const lines = block.split("\n");

  for (const line of lines) {
    const colonIndex = line.indexOf(":");
    if (colonIndex > -1) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();
      // Remove quotes if present
      value = value.replace(/^["']|["']$/g, "");
      if (key && value) {
        result[key] = value;
      }
    }
  }

  return result;
}

function parseStatus(content: string): ContentStatus {
  if (content.includes("**Section Status:** ready")) return "ready";
  if (content.includes("**Section Status:** inferred")) return "inferred";
  return "placeholder";
}

// =====================================
// SECTION PARSERS
// =====================================

function parseTheme(sections: Record<string, string>): ThemeConfig {
  const header = sections["HEADER"] || "";

  // Extract accent color
  const accentMatch = header.match(/\*\*Accent Color:\*\*\s*([^\n]+)/);
  const accentColorRaw = accentMatch ? accentMatch[1].trim() : "#6366f1";
  // Extract hex from format like "Electric Blue (#1400ff)"
  const hexMatch = accentColorRaw.match(/#[0-9a-fA-F]{6}/);
  const accentColor = hexMatch ? hexMatch[0] : "#6366f1";

  // Extract fonts
  const fontsMatch = header.match(/\*\*Fonts:\*\*\s*([^\n]+)/);
  const fontsRaw = fontsMatch ? fontsMatch[1].trim() : "Playfair Display + SF Pro Display";
  const fontParts = fontsRaw.split("+").map((f) => f.trim().replace(/\s*\([^)]*\)/g, ""));

  // Validate fonts against available options
  const serifFont = AVAILABLE_FONTS.serif.includes(fontParts[0] as SerifFont)
    ? (fontParts[0] as SerifFont)
    : "Playfair Display";
  const sansFont = AVAILABLE_FONTS.sans.includes(fontParts[1] as SansFont)
    ? (fontParts[1] as SansFont)
    : "SF Pro Display";

  return {
    accentColor,
    fonts: {
      serif: serifFont,
      sans: sansFont,
    },
  };
}

function parseConsultantInfo(sections: Record<string, string>) {
  const content = sections["CONSULTANT INFO"] || "";
  const block = extractCodeBlock(content);
  const parsed = parseYamlLikeBlock(block);

  return {
    name: parsed.name || "Consultant Name",
    role: parsed.role || "Consultant",
    tagline: parsed.tagline || "",
    email: parsed.email || undefined,
    location: parsed.location || "",
    linkedin: parsed.linkedin || undefined,
  };
}

function parseHero(sections: Record<string, string>) {
  const content = sections["HERO"] || "";
  const block = extractCodeBlock(content);
  const parsed = parseYamlLikeBlock(block);

  // Parse stats from the table
  const stats: HeroStat[] = [];
  const statsTableMatch = content.match(/\*\*Stats[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (statsTableMatch) {
    const tableContent = statsTableMatch[1];
    // Parse table rows (format: #ValueSuffixLabelStatus...)
    // This is a simplified parser - the format varies
    const rows = tableContent.split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      const parts = row.split(/\t|\|/).map((p) => p.trim());
      if (parts.length >= 4) {
        const isPlaceholder = parts[parts.length - 1]?.toLowerCase() === "placeholder";
        const valueMatch = parts[1]?.match(/(\d+)/);
        const value = valueMatch ? parseInt(valueMatch[1]) : 0;
        const suffix = parts[1]?.replace(/\d+/g, "").trim() || "";
        const label = parts[parts.length - 2] || parts[3] || "";

        stats.push({
          value,
          suffix,
          label,
          isPlaceholder,
        });
      }
    }
  }

  // If no stats parsed, add defaults
  if (stats.length === 0) {
    stats.push(
      { value: 20, suffix: "+", label: "Years Experience", isPlaceholder: false },
      { value: 50, suffix: "+", label: "Clients Served", isPlaceholder: false }
    );
  }

  // Parse headshot URL
  const headshotMatch = content.match(/URL or file:\s*`([^`]+)`/);
  const headshot = headshotMatch ? headshotMatch[1] : undefined;

  return {
    headline: parsed.headline || undefined,
    headlineHave: parsed.headline_have || "vision",
    headlineNeed: parsed.headline_need || "systems",
    subtext: parsed.subtext || "",
    ctaText: parsed.cta_text || "Let's Talk",
    stats,
    headshot,
    status: parseStatus(content),
  };
}

function parsePainPoints(sections: Record<string, string>) {
  const content = sections["PAIN POINTS (\"The Gap\")"] || sections["PAIN POINTS"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse pain points from table
  const painPoints: PainPoint[] = [];
  const tableMatch = content.match(/\*\*Pain Points[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (tableMatch) {
    const rows = tableMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Format: #LabelTextIcon Keyword
      const labelMatch = row.match(/^\d+([A-Z][^A-Z]+(?:[A-Z][^A-Z]+)*)/);
      if (labelMatch) {
        const remaining = row.substring(labelMatch[0].length);
        const iconMatch = remaining.match(/(clock|users|refresh|target|chart|shield)\s*$/i);
        const icon = iconMatch ? iconMatch[1].toLowerCase() : "clock";
        const text = remaining.replace(/(clock|users|refresh|target|chart|shield)\s*$/i, "").trim();

        painPoints.push({
          label: labelMatch[1].replace(/([A-Z])/g, " $1").trim(),
          text,
          iconKeyword: icon as PainPoint["iconKeyword"],
        });
      }
    }
  }

  // Parse quote
  const quoteMatch = content.match(/\*\*Consultant Quote:\*\*[\s\S]*?`quote:\s*"([^"]+)"`/);
  const quote = quoteMatch ? quoteMatch[1] : "";

  return {
    label: headerParsed.label || "The Gap",
    headline: headerParsed.headline || "The challenge",
    description: headerParsed.description || "",
    painPoints,
    quote,
    status: parseStatus(content),
  };
}

function parseQualifiers(sections: Record<string, string>) {
  const content = sections["QUALIFIERS (\"Who I Work With\")"] || sections["QUALIFIERS"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse checklist items
  const items: string[] = [];
  const tableMatch = content.match(/\*\*Checklist Items[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (tableMatch) {
    const rows = tableMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      const text = row.replace(/^\d+/, "").trim();
      if (text) items.push(text);
    }
  }

  return {
    label: headerParsed.label || "Who I Work With",
    headline: headerParsed.headline || "This might be a fit if...",
    description: headerParsed.description || "",
    items,
    status: parseStatus(content),
  };
}

function parseServices(sections: Record<string, string>) {
  const content = sections["SERVICES"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse packages
  const packages: ServicePackage[] = [];
  const packageMatches = content.matchAll(/\*\*Package \d+:\*\*[\s\S]*?`([\s\S]*?)`/g);

  for (const match of packageMatches) {
    const parsed = parseYamlLikeBlock(match[1]);

    // Parse deliverables
    const deliverables: string[] = [];
    const deliverablesMatch = match[1].match(/deliverables:\s*\n([\s\S]*?)(?=highlight:|$)/);
    if (deliverablesMatch) {
      const delLines = deliverablesMatch[1].split("\n");
      for (const line of delLines) {
        const itemMatch = line.match(/-\s*"([^"]+)"/);
        if (itemMatch) deliverables.push(itemMatch[1]);
      }
    }

    packages.push({
      name: parsed.name || "Package",
      timeline: parsed.timeline || "",
      description: parsed.description || "",
      deliverables,
      highlight: parsed.highlight === "true",
    });
  }

  return {
    label: headerParsed.label || "Services",
    headline: headerParsed.headline || "How We Work Together",
    tagline: headerParsed.tagline || "",
    packages,
    status: parseStatus(content),
  };
}

function parseProcess(sections: Record<string, string>) {
  const content = sections["PROCESS (\"The Roadmap\")"] || sections["PROCESS"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse steps from table
  const steps: ProcessStep[] = [];
  const tableMatch = content.match(/\*\*Steps[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (tableMatch) {
    const rows = tableMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Format: #NumTitleDescriptionDurationFocusOutput
      const numMatch = row.match(/^(\d+)(\d{2})/);
      if (numMatch) {
        const num = numMatch[2];
        const remaining = row.substring(numMatch[0].length);
        // Try to split by common patterns
        const titleMatch = remaining.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/);
        if (titleMatch) {
          const title = titleMatch[1];
          const rest = remaining.substring(title.length);
          // Extract duration pattern like "1-2 weeks"
          const durationMatch = rest.match(/(\d+-?\d*\s*weeks?|Ongoing)/i);
          const duration = durationMatch ? durationMatch[1] : undefined;

          steps.push({
            num,
            title,
            description: rest.replace(/\d+-?\d*\s*weeks?|Ongoing/gi, "").trim().split(/[A-Z][a-z]+$/)[0] || "",
            duration,
          });
        }
      }
    }
  }

  // If no steps parsed, use defaults
  if (steps.length === 0) {
    steps.push(
      { num: "01", title: "Discovery", description: "Understanding your current context." },
      { num: "02", title: "Strategy", description: "Developing a tailored approach." },
      { num: "03", title: "Implementation", description: "Putting plans into action." }
    );
  }

  return {
    label: headerParsed.label || "The Roadmap",
    headline: headerParsed.headline || "From vision to practice",
    steps,
    status: parseStatus(content),
  };
}

function parseCaseStudies(sections: Record<string, string>) {
  const content = sections["CASE STUDIES (\"Selected Work\")"] || sections["CASE STUDIES"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse case studies
  const caseStudies: CaseStudy[] = [];
  const studyMatches = content.matchAll(/\*\*Case Study \d+:\*\*[\s\S]*?`([\s\S]*?)`/g);

  for (const match of studyMatches) {
    const parsed = parseYamlLikeBlock(match[1]);

    caseStudies.push({
      client: parsed.client || "Client",
      industry: parsed.industry || "Industry",
      year: parsed.year || "",
      headline: parsed.headline || "",
      challenge: parsed.challenge || "",
      approach: parsed.approach || "",
      outcome: parsed.outcome || "",
      stat: {
        value: parsed.stat_value || "-",
        label: parsed.stat_label || "Metric",
      },
      isPlaceholder: parsed.isPlaceholder === "true",
    });
  }

  return {
    label: headerParsed.label || "In Practice",
    headline: headerParsed.headline || "Selected Work",
    caseStudies,
    status: parseStatus(content),
  };
}

function parseTestimonials(sections: Record<string, string>) {
  const content = sections["TESTIMONIALS"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse testimonials from table
  const testimonials: Testimonial[] = [];
  const tableMatch = content.match(/\*\*Testimonials[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (tableMatch) {
    const rows = tableMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Skip rows with "missing"
      if (row.includes("missing")) continue;

      // Format: #QuoteAuthorRoleStatus
      const numMatch = row.match(/^(\d+)/);
      if (numMatch) {
        const remaining = row.substring(numMatch[0].length);
        // Try to extract quote (first long text), author, role
        // This is tricky without proper delimiters
        const parts = remaining.split(/(?=[A-Z][a-z]+\s+[A-Z])/);
        if (parts.length >= 1) {
          // Find author pattern (usually a name)
          const authorMatch = remaining.match(/([A-Z][a-z]+\s+[A-Z][a-z]+)([A-Z][^a-z]|[A-Z][a-z]+'\s|$)/);
          if (authorMatch) {
            const author = authorMatch[1].trim();
            const authorIndex = remaining.indexOf(author);
            const quote = remaining.substring(0, authorIndex).trim();
            const role = remaining.substring(authorIndex + author.length).replace(/ready|inferred|placeholder/gi, "").trim();

            if (quote && author) {
              testimonials.push({ quote, author, role });
            }
          }
        }
      }
    }
  }

  return {
    label: headerParsed.label || "What People Say",
    headline: headerParsed.headline || "Testimonials",
    testimonials,
    status: parseStatus(content),
  };
}

function parseBio(sections: Record<string, string>) {
  const content = sections["BIO (\"About\")"] || sections["BIO"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse career timeline
  const careerPrimary: CareerItem[] = [];
  const careerEarlier: CareerItem[] = [];

  const primaryMatch = content.match(/\*\*Career Timeline - Primary[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (primaryMatch) {
    const rows = primaryMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Format: #PeriodRoleCompany
      const match = row.match(/^\d+(\d{4}[–-][^A-Z]*)(.*?)([A-Z].*?)$/);
      if (match) {
        careerPrimary.push({
          period: match[1].trim(),
          role: match[2].trim(),
          company: match[3].trim(),
        });
      }
    }
  }

  const earlierMatch = content.match(/\*\*Career Timeline - Earlier[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (earlierMatch) {
    const rows = earlierMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      const match = row.match(/^\d+(\d{4}[–-][^A-Z]*)(.*?)([A-Z].*?)$/);
      if (match) {
        careerEarlier.push({
          period: match[1].trim(),
          role: match[2].trim(),
          company: match[3].trim(),
        });
      }
    }
  }

  // Parse credentials
  const credentials: Credential[] = [];
  const credMatch = content.match(/\*\*Credentials:\*\*[\s\S]*?```([\s\S]*?)```/);
  if (credMatch) {
    const rows = credMatch[1].split("\n").filter((r) => r.match(/^[A-Z]/));
    for (const row of rows) {
      const parts = row.split(/(?=[A-Z]{2,}|BA\s|MA)/);
      if (parts.length >= 2) {
        credentials.push({
          type: parts[0].trim(),
          detail: parts.slice(1).join("").trim(),
        });
      }
    }
  }

  // Parse narrative paragraphs
  const narrativeParagraphs: string[] = [];
  const paraMatches = content.matchAll(/Paragraph \d+[^:]*:\s*`([^`]+)`/g);
  for (const match of paraMatches) {
    narrativeParagraphs.push(match[1].trim());
  }

  // Parse highlights
  const highlights: BioHighlight[] = [];
  const highlightsMatch = content.match(/\*\*Highlight Stats[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (highlightsMatch) {
    const rows = highlightsMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Format: #ValueLabelContext
      const match = row.match(/^\d+([\d+]+)(.+)/);
      if (match) {
        const value = match[1];
        const rest = match[2];
        const labelEnd = rest.search(/[a-z][A-Z]/);
        if (labelEnd > -1) {
          highlights.push({
            value,
            label: rest.substring(0, labelEnd + 1).trim(),
            context: rest.substring(labelEnd + 1).trim(),
          });
        }
      }
    }
  }

  return {
    label: headerParsed.label || "About",
    headline: headerParsed.headline || "About",
    careerPrimary,
    careerEarlier,
    credentials,
    narrativeParagraphs,
    highlights,
    status: parseStatus(content),
  };
}

function parseFAQ(sections: Record<string, string>) {
  const content = sections["FAQ"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse FAQs from table
  const faqs: FAQItem[] = [];
  const tableMatch = content.match(/\*\*FAQs[^*]*\*\*[\s\S]*?```([\s\S]*?)```/);
  if (tableMatch) {
    const rows = tableMatch[1].split("\n").filter((r) => r.match(/^\d/));
    for (const row of rows) {
      // Format: #QuestionAnswerStatus
      const match = row.match(/^\d+(.+?)\?/);
      if (match) {
        const question = match[1].trim() + "?";
        const remaining = row.substring(row.indexOf("?") + 1);
        const answer = remaining.includes("placeholder") ? undefined : remaining.replace(/placeholder|ready|inferred/gi, "").trim() || undefined;
        faqs.push({ question, answer });
      }
    }
  }

  return {
    headline: headerParsed.headline || "Common Questions",
    faqs,
    status: parseStatus(content),
  };
}

function parseContact(sections: Record<string, string>) {
  const content = sections["CONTACT"] || "";
  const headerBlock = extractCodeBlock(content);
  const headerParsed = parseYamlLikeBlock(headerBlock);

  // Parse contact info
  const contactMatch = content.match(/\*\*Contact Info:\*\*[\s\S]*?`([\s\S]*?)`/);
  const contactParsed = contactMatch ? parseYamlLikeBlock(contactMatch[1]) : {};

  return {
    label: headerParsed.label || "Get in Touch",
    headlineLine1: headerParsed.headline_line1 || "Ready to",
    headlineLine2: headerParsed.headline_line2 || "talk?",
    body: headerParsed.body || "",
    email: contactParsed.email || undefined,
    calendly: contactParsed.calendly || undefined,
    linkedin: contactParsed.linkedin || undefined,
    location: contactParsed.location || "",
    availability: contactParsed.availability || undefined,
    status: parseStatus(content),
  };
}

function parseMetadata(sections: Record<string, string>) {
  const content = sections["METADATA"] || "";
  const block = extractCodeBlock(content);
  const parsed = parseYamlLikeBlock(block);

  return {
    title: parsed.title || "Consultant Website",
    description: parsed.description || "",
    ogImage: parsed.og_image || undefined,
  };
}

// =====================================
// HARDCODED DATA ALTERNATIVE
// =====================================

/**
 * Creates template data from a simple JavaScript object.
 * Use this when you don't need markdown parsing.
 */
export function createConsultantData(
  data: Partial<ConsultantTemplateData>
): ConsultantTemplateData {
  const defaults: ConsultantTemplateData = {
    theme: {
      accentColor: "#6366f1",
      fonts: { serif: "Playfair Display" as SerifFont, sans: "SF Pro Display" as SansFont },
    },
    consultant: {
      name: "Consultant Name",
      role: "Consultant",
      tagline: "",
      location: "",
    },
    hero: {
      headline: undefined,
      headlineHave: "vision",
      headlineNeed: "systems",
      subtext: "",
      ctaText: "Let's Talk",
      stats: [],
      status: "placeholder",
    },
    painPoints: {
      label: "The Gap",
      headline: "The challenge",
      description: "",
      painPoints: [],
      quote: "",
      status: "placeholder",
    },
    qualifiers: {
      label: "Who I Work With",
      headline: "This might be a fit if...",
      description: "",
      items: [],
      status: "placeholder",
    },
    services: {
      label: "Services",
      headline: "How We Work Together",
      tagline: "",
      packages: [],
      status: "placeholder",
    },
    process: {
      label: "The Roadmap",
      headline: "From vision to practice",
      steps: [],
      status: "placeholder",
    },
    caseStudies: {
      label: "In Practice",
      headline: "Selected Work",
      caseStudies: [],
      status: "placeholder",
    },
    testimonials: {
      label: "What People Say",
      headline: "Testimonials",
      testimonials: [],
      status: "placeholder",
    },
    bio: {
      label: "About",
      headline: "About",
      careerPrimary: [],
      careerEarlier: [],
      credentials: [],
      narrativeParagraphs: [],
      highlights: [],
      status: "placeholder",
    },
    faq: {
      headline: "Common Questions",
      faqs: [],
      status: "placeholder",
    },
    contact: {
      label: "Get in Touch",
      headlineLine1: "Ready to",
      headlineLine2: "talk?",
      body: "",
      location: "",
      status: "placeholder",
    },
    metadata: {
      title: "Consultant Website",
      description: "",
    },
  };

  return {
    ...defaults,
    ...data,
    theme: { ...defaults.theme, ...data.theme },
    consultant: { ...defaults.consultant, ...data.consultant },
    hero: { ...defaults.hero, ...data.hero },
    painPoints: { ...defaults.painPoints, ...data.painPoints },
    qualifiers: { ...defaults.qualifiers, ...data.qualifiers },
    services: { ...defaults.services, ...data.services },
    process: { ...defaults.process, ...data.process },
    caseStudies: { ...defaults.caseStudies, ...data.caseStudies },
    testimonials: { ...defaults.testimonials, ...data.testimonials },
    bio: { ...defaults.bio, ...data.bio },
    faq: { ...defaults.faq, ...data.faq },
    contact: { ...defaults.contact, ...data.contact },
    metadata: { ...defaults.metadata, ...data.metadata },
  };
}

