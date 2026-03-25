// Consultant Template System
// Export all types and utilities

export * from "./types";
export { AVAILABLE_FONTS } from "./types";
export { parseConsultantMarkdown, createConsultantData } from "./parser";
export { parseHeroHeadline, headlineToString, usesLegacyFormat } from "./hero-headline";
export type { HeadlineSegment, ParsedHeadline } from "./hero-headline";

