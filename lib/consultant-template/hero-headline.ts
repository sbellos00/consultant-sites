import type { HeroData } from "./types";

export interface HeadlineSegment {
  text: string;
  isAccent: boolean;
  type?: "have" | "need"; // For templates that style them differently
}

export interface ParsedHeadline {
  /** Array of segments for inline rendering */
  segments: HeadlineSegment[];
  /** Whether this is using the legacy have/need format */
  isLegacyFormat: boolean;
}

/**
 * Parses hero headline data into renderable segments.
 * 
 * Supports these formats:
 * 1. Custom headline with {have}/{need} placeholders: "Transform your {have} into {need}"
 * 2. Custom headline with {accent} placeholder: "The future is {accent}bright{/accent}"
 * 3. Line breaks with {br}: "Your vision.{br}Our expertise."
 * 4. Legacy format (fallback): Uses headlineHave/headlineNeed with "You have the X. You need the Y."
 * 
 * @example
 * // Custom headline with line break
 * hero.headline = "Transform your {have}.{br}Build lasting {need}."
 * // Returns: [
 * //   { text: "Transform your ", isAccent: false },
 * //   { text: "vision", isAccent: true, type: "have" },
 * //   { text: ".", isAccent: false },
 * //   { text: "\n", isAccent: false },
 * //   { text: "Build lasting ", isAccent: false },
 * //   { text: "systems", isAccent: true, type: "need" },
 * //   { text: ".", isAccent: false }
 * // ]
 * 
 * @example
 * // Legacy format (no headline provided)
 * // Returns: [
 * //   { text: "You have the ", isAccent: false },
 * //   { text: "vision", isAccent: true, type: "have" },
 * //   { text: ".\nYou need the ", isAccent: false },
 * //   { text: "systems", isAccent: true, type: "need" },
 * //   { text: ".", isAccent: false }
 * // ]
 */
export function parseHeroHeadline(hero: HeroData): ParsedHeadline {
  // If custom headline is provided, parse it
  if (hero.headline) {
    return {
      segments: parseCustomHeadline(
        hero.headline,
        hero.headlineHave ?? "",
        hero.headlineNeed ?? ""
      ),
      isLegacyFormat: false,
    };
  }

  // Legacy format: "You have the X. You need the Y."
  return {
    segments: [
      { text: "You have the ", isAccent: false },
      { text: hero.headlineHave ?? "", isAccent: true, type: "have" },
      { text: ".", isAccent: false },
      { text: "\n", isAccent: false }, // Line break marker
      { text: "You need the ", isAccent: false },
      { text: hero.headlineNeed ?? "", isAccent: true, type: "need" },
      { text: ".", isAccent: false },
    ],
    isLegacyFormat: true,
  };
}

/**
 * Parses a custom headline string with placeholders.
 * Supports {have}, {need}, {br}, and {accent}text{/accent} syntax.
 */
function parseCustomHeadline(
  headline: string,
  headlineHave: string,
  headlineNeed: string
): HeadlineSegment[] {
  const segments: HeadlineSegment[] = [];
  
  // Replace {have} and {need} with actual values, tracking positions
  // Pattern matches: {have}, {need}, {br}, {accent}...{/accent}
  const pattern = /\{have\}|\{need\}|\{br\}|\{accent\}(.*?)\{\/accent\}/g;
  
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(headline)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      const text = headline.slice(lastIndex, match.index);
      if (text) {
        segments.push({ text, isAccent: false });
      }
    }

    // Handle the match
    if (match[0] === "{have}") {
      segments.push({ text: headlineHave, isAccent: true, type: "have" });
    } else if (match[0] === "{need}") {
      segments.push({ text: headlineNeed, isAccent: true, type: "need" });
    } else if (match[0] === "{br}") {
      segments.push({ text: "\n", isAccent: false });
    } else if (match[1] !== undefined) {
      // {accent}text{/accent}
      segments.push({ text: match[1], isAccent: true });
    }

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < headline.length) {
    segments.push({ text: headline.slice(lastIndex), isAccent: false });
  }

  return segments;
}

/**
 * Helper to check if hero data uses the legacy have/need format.
 */
export function usesLegacyFormat(hero: HeroData): boolean {
  return !hero.headline;
}

/**
 * Renders headline segments to a simple string (for SEO/accessibility).
 */
export function headlineToString(hero: HeroData): string {
  const { segments } = parseHeroHeadline(hero);
  return segments.map(s => s.text).join("").replace(/\n/g, " ");
}

