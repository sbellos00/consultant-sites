// =====================================
// PREVIEW HELPERS
// Data-driven notes for consultant template sections
// =====================================

import type {
  ContentStatus,
  TestimonialsData,
  CaseStudiesData,
  ServicesData,
  HeroData,
  BioData,
  FAQData,
  ProcessData,
  ContactData,
  PainPointsData,
  QualifiersData,
} from "./types";

export interface PreviewNote {
  title: string;
  message: string;
  show: boolean;
}

// =====================================
// SECTION STATUS NOTE
// =====================================

export function getSectionStatusNote(
  status: ContentStatus,
  sectionName: string
): string {
  switch (status) {
    case "ready":
      return `${sectionName} confirmed`;
    case "inferred":
      return `${sectionName} drafted from your background`;
    case "placeholder":
      return `${sectionName} needs your input`;
    default:
      return "";
  }
}

// =====================================
// TESTIMONIALS
// =====================================

export function getTestimonialsNote(data: TestimonialsData): PreviewNote {
  const count = data.testimonials.length;
  const totalLinkedIn = data.totalLinkedInCount;

  if (count === 0) {
    return {
      title: "No testimonials yet",
      message:
        "Client quotes are powerful social proof. Even 1-2 short quotes would help.",
      show: true,
    };
  }

  // LinkedIn data with more available than shown
  if (totalLinkedIn && totalLinkedIn > count) {
    return {
      title: "LinkedIn recommendations",
      message: `Showing ${count} of ${totalLinkedIn} available. These are pulled directly from LinkedIn.`,
      show: true,
    };
  }

  // LinkedIn data showing all available
  if (totalLinkedIn && totalLinkedIn === count) {
    return {
      title: "LinkedIn recommendations",
      message: `All ${count} recommendations from LinkedIn.`,
      show: true,
    };
  }

  if (count < 3) {
    return {
      title: `${count} testimonial${count > 1 ? "s" : ""} - room for more`,
      message: "Consider adding 1-2 more quotes for stronger credibility.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Testimonials ready for review",
      message: `${count} testimonials pulled from your network. Verify they're accurate.`,
      show: true,
    };
  }

  return {
    title: "Strong social proof",
    message: `${count} client testimonials ready.`,
    show: true,
  };
}

// =====================================
// CASE STUDIES
// =====================================

export function getCaseStudiesNote(data: CaseStudiesData): PreviewNote {
  const total = data.caseStudies.length;
  const realCount = data.caseStudies.filter((c) => !c.isPlaceholder).length;
  const placeholderCount = total - realCount;

  if (total === 0) {
    return {
      title: "No case studies yet",
      message:
        "Even one detailed example of your work would strengthen credibility.",
      show: true,
    };
  }

  if (realCount === 0) {
    return {
      title: `${placeholderCount} draft case ${placeholderCount > 1 ? "studies" : "study"}`,
      message: "These need real client details and outcomes to be effective.",
      show: true,
    };
  }

  if (placeholderCount > 0) {
    return {
      title: `${realCount} complete, ${placeholderCount} draft`,
      message: "Fill in the draft case studies with real details when ready.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Case studies ready for review",
      message: `${realCount} case studies drafted from your experience. Verify details and metrics.`,
      show: true,
    };
  }

  return {
    title: "Case studies complete",
    message: `${realCount} detailed case ${realCount > 1 ? "studies" : "study"} with outcomes.`,
    show: true,
  };
}

// =====================================
// SERVICES
// =====================================

export function getServicesNote(data: ServicesData): PreviewNote {
  const count = data.packages.length;
  const withOutcomes = data.packages.filter((p) => p.outcome).length;
  const withDeliverables = data.packages.filter(
    (p) => p.deliverables.length > 0
  ).length;

  if (count === 0) {
    return {
      title: "No services defined",
      message: "Add at least 2-3 service packages to show what you offer.",
      show: true,
    };
  }

  const issues: string[] = [];
  if (withOutcomes < count) {
    issues.push(`${count - withOutcomes} missing outcomes`);
  }
  if (withDeliverables < count) {
    issues.push(`${count - withDeliverables} missing deliverables`);
  }

  if (issues.length > 0) {
    return {
      title: `${count} packages - needs detail`,
      message: `${issues.join(", ")}. Outcomes help clients understand the value.`,
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Services ready for review",
      message: `${count} packages drafted. Customize names, timelines, and pricing.`,
      show: true,
    };
  }

  return {
    title: "Services defined",
    message: `${count} packages with outcomes and deliverables.`,
    show: true,
  };
}

// =====================================
// HERO
// =====================================

export function getHeroNote(
  data: HeroData,
  hasHeadshot: boolean
): PreviewNote {
  const issues: string[] = [];

  if (!data.headline) {
    issues.push("headline needed");
  }
  if (!hasHeadshot) {
    issues.push("photo needed");
  }

  const realStats = data.stats.filter((s) => !s.isPlaceholder).length;
  const placeholderStats = data.stats.length - realStats;

  if (placeholderStats > 0) {
    issues.push(`${placeholderStats} placeholder stat${placeholderStats > 1 ? "s" : ""}`);
  }

  if (issues.length > 0) {
    return {
      title: "Hero section incomplete",
      message: `Missing: ${issues.join(", ")}.`,
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Hero ready for review",
      message: `Headline and ${realStats} stats drafted. Make sure they feel right.`,
      show: true,
    };
  }

  return {
    title: "Hero complete",
    message: `Strong headline with ${realStats} credibility stats.`,
    show: true,
  };
}

// =====================================
// BIO
// =====================================

export function getBioNote(data: BioData, hasPhoto: boolean): PreviewNote {
  const issues: string[] = [];

  if (!hasPhoto) {
    issues.push("photo needed");
  }
  if (data.narrativeParagraphs.length === 0) {
    issues.push("bio text needed");
  }
  if (data.highlights.length === 0) {
    issues.push("highlights needed");
  }
  if (data.credentials.length === 0) {
    issues.push("credentials needed");
  }

  if (issues.length > 0) {
    return {
      title: "Bio section incomplete",
      message: `Missing: ${issues.join(", ")}.`,
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Bio ready for review",
      message: `Career story drafted with ${data.highlights.length} highlights. Personalize as needed.`,
      show: true,
    };
  }

  return {
    title: "Bio complete",
    message: `Full career story with ${data.highlights.length} highlights and ${data.credentials.length} credentials.`,
    show: true,
  };
}

// =====================================
// FAQ
// =====================================

export function getFAQNote(data: FAQData): PreviewNote {
  const total = data.faqs.length;
  const answered = data.faqs.filter((f) => f.answer && f.answer.trim()).length;
  const unanswered = total - answered;

  if (total === 0) {
    return {
      title: "No FAQs yet",
      message: "Common questions help address objections before they arise.",
      show: true,
    };
  }

  if (unanswered > 0) {
    return {
      title: `${unanswered} question${unanswered > 1 ? "s" : ""} need answers`,
      message: `${answered} of ${total} FAQs answered. Complete the rest to help visitors.`,
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "FAQs ready for review",
      message: `${total} Q&As drafted. Adjust the answers to match your voice.`,
      show: true,
    };
  }

  return {
    title: "FAQs complete",
    message: `${total} questions answered.`,
    show: true,
  };
}

// =====================================
// PROCESS
// =====================================

export function getProcessNote(data: ProcessData): PreviewNote {
  const count = data.steps.length;
  const withDuration = data.steps.filter((s) => s.duration).length;

  if (count === 0) {
    return {
      title: "No process defined",
      message: "A clear process helps clients understand what to expect.",
      show: true,
    };
  }

  if (count < 3) {
    return {
      title: `${count} step${count > 1 ? "s" : ""} - consider adding more`,
      message: "3-5 steps typically gives enough detail without overwhelming.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Process ready for review",
      message: `${count}-step process drafted. Adjust to match how you actually work.`,
      show: true,
    };
  }

  return {
    title: "Process defined",
    message: `Clear ${count}-step roadmap${withDuration > 0 ? " with timelines" : ""}.`,
    show: true,
  };
}

// =====================================
// CONTACT
// =====================================

export function getContactNote(data: ContactData): PreviewNote {
  const channels: string[] = [];
  if (data.email) channels.push("email");
  if (data.phone) channels.push("phone");
  if (data.calendly) channels.push("booking");
  if (data.linkedin) channels.push("LinkedIn");

  if (channels.length === 0) {
    return {
      title: "No contact methods",
      message: "Add at least email or a booking link so visitors can reach you.",
      show: true,
    };
  }

  if (!data.email && !data.calendly) {
    return {
      title: "Limited contact options",
      message: "Consider adding email or a booking link for easier outreach.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Contact info ready for review",
      message: `${channels.length} contact methods. Verify they're current.`,
      show: true,
    };
  }

  return {
    title: "Contact ready",
    message: `${channels.length} ways to get in touch: ${channels.join(", ")}.`,
    show: true,
  };
}

// =====================================
// PAIN POINTS (Problem section)
// =====================================

export function getPainPointsNote(data: PainPointsData): PreviewNote {
  const count = data.painPoints.length;

  if (count === 0) {
    return {
      title: "No pain points defined",
      message: "Articulating client problems shows you understand their world.",
      show: true,
    };
  }

  if (count < 3) {
    return {
      title: `${count} pain point${count > 1 ? "s" : ""} - consider more`,
      message: "3-4 pain points typically resonates without overwhelming.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Pain points ready for review",
      message: `${count} problems identified. Make sure they match what you hear from clients.`,
      show: true,
    };
  }

  return {
    title: "Pain points defined",
    message: `${count} client problems articulated.`,
    show: true,
  };
}

// =====================================
// QUALIFIERS
// =====================================

export function getQualifiersNote(data: QualifiersData): PreviewNote {
  const count = data.items.length;

  if (count === 0) {
    return {
      title: "No qualifiers defined",
      message: "Help visitors self-select by describing your ideal client.",
      show: true,
    };
  }

  if (data.status === "inferred") {
    return {
      title: "Qualifiers ready for review",
      message: `${count} criteria drafted. Refine to match your ideal client profile.`,
      show: true,
    };
  }

  return {
    title: "Qualifiers defined",
    message: `${count} criteria for ideal clients.`,
    show: true,
  };
}
