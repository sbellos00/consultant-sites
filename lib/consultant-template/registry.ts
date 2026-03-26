import fs from "fs";
import path from "path";
import type { ConsultantTemplateData, Testimonial, CareerItem } from "./types";
import { getConsultantBySlug } from "@/lib/notion/client";
import { getLinkedInRecordBySlug } from "@/lib/notion/linkedin-client";
import type { LinkedInRecommendation, LinkedInExperience } from "@/lib/notion/linkedin-types";

// File-based fallback data
import { laurieGagnonData } from "./data/laurie-gagnon";
import { alexStettinskiData } from "./data/alex-stettinski";
import { ateshaData } from "./data/atesha";

// Local file fallback registry
export const localConsultants: Record<string, ConsultantTemplateData> = {
  "laurie-gagnon": laurieGagnonData,
  "alex-stettinski": alexStettinskiData,
  "atesha": ateshaData,
};

export type ConsultantSlug = keyof typeof localConsultants;

// JSON database directory (sibling folder to this project, for local dev)
const JSON_DATABASE_DIR = path.resolve(process.cwd(), "..", "keynote-speakers-database");
// Local consultant data directory (inside the project, for Vercel deployment)
const LOCAL_DATA_DIR = path.resolve(process.cwd(), "consultant-data");

/**
 * Unwrap v2 JSON format: extracts site_config as the flat data and merges root-level metadata.
 * V2 files have { site_config: { theme, consultant, hero, ... }, project_brief: {...}, metadata: {...} }
 */
/**
 * Recursively remove all _meta keys from an object so templates never see them.
 */
function stripMeta(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(stripMeta);
  if (obj && typeof obj === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (k === "_meta") continue;
      out[k] = stripMeta(v);
    }
    return out;
  }
  return obj;
}

function unwrapV2Json(parsed: Record<string, unknown>): ConsultantTemplateData {
  const siteConfig = parsed.site_config as Record<string, unknown>;
  const rootMetadata = parsed.metadata as Record<string, unknown> | undefined;
  const data = { ...siteConfig } as Record<string, unknown>;
  if (rootMetadata) {
    data.metadata = rootMetadata;
  }
  return stripMeta(data) as ConsultantTemplateData;
}

/**
 * Load consultant data from JSON database files.
 * Scans all database-* folders for {slug}.json, and all subdirectories for v2-{slug}.json.
 * V2 files (with site_config wrapper) take priority over v1 files.
 */
function loadJsonFromDatabase(slug: string): ConsultantTemplateData | null {
  // Check local project directory first (works on Vercel and locally)
  const localV2 = findV2Json(LOCAL_DATA_DIR, slug, 1);
  if (localV2) return localV2;

  try {
    if (!fs.existsSync(JSON_DATABASE_DIR)) return null;

    // Scan sibling directory for v2-{slug}.json
    const v2Data = findV2Json(JSON_DATABASE_DIR, slug);
    if (v2Data) return v2Data;

    // Fall back to v1: scan database-* folders for {slug}.json
    const dbFolders = fs.readdirSync(JSON_DATABASE_DIR).filter(
      (name) => name.startsWith("database-") && fs.statSync(path.join(JSON_DATABASE_DIR, name)).isDirectory()
    );

    for (const folder of dbFolders) {
      const jsonPath = path.join(JSON_DATABASE_DIR, folder, `${slug}.json`);
      if (fs.existsSync(jsonPath)) {
        const raw = fs.readFileSync(jsonPath, "utf-8");
        return JSON.parse(raw) as ConsultantTemplateData;
      }
    }
  } catch (error) {
    console.error(`[Registry] JSON database load failed for ${slug}:`, error);
  }
  return null;
}

/**
 * Recursively search for v2-{slug}.json in a directory tree.
 * Returns unwrapped ConsultantTemplateData if found, null otherwise.
 */
function findV2Json(dir: string, slug: string, maxDepth = 3): ConsultantTemplateData | null {
  if (maxDepth <= 0) return null;
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    // Check for v2 file in current directory
    const v2Filename = `v2-${slug}.json`;
    for (const entry of entries) {
      if (entry.isFile() && entry.name === v2Filename) {
        const raw = fs.readFileSync(path.join(dir, entry.name), "utf-8");
        const parsed = JSON.parse(raw);
        if (parsed.site_config) {
          return unwrapV2Json(parsed);
        }
        // If no site_config wrapper, treat as regular v1
        return parsed as ConsultantTemplateData;
      }
    }
    // Recurse into subdirectories
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const result = findV2Json(path.join(dir, entry.name), slug, maxDepth - 1);
        if (result) return result;
      }
    }
  } catch {
    // Ignore permission errors, etc.
  }
  return null;
}

/**
 * Recursively collect v2 slugs (v2-{slug}.json files) from a directory tree.
 */
function collectV2Slugs(dir: string, slugs: Set<string>, maxDepth = 3): void {
  if (maxDepth <= 0) return;
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.startsWith("v2-") && entry.name.endsWith(".json")) {
        // v2-drew-jensen.json -> drew-jensen
        slugs.add(entry.name.replace(/^v2-/, "").replace(/\.json$/, ""));
      }
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        collectV2Slugs(path.join(dir, entry.name), slugs, maxDepth - 1);
      }
    }
  } catch {
    // Ignore permission errors
  }
}

/**
 * List all available slugs from local .ts files and JSON database files (v1 + v2).
 */
export function listAllLocalSlugs(): string[] {
  const slugs = new Set<string>(Object.keys(localConsultants));

  // Collect from local project directory (works on Vercel)
  collectV2Slugs(LOCAL_DATA_DIR, slugs, 1);

  try {
    if (fs.existsSync(JSON_DATABASE_DIR)) {
      // Collect v1 slugs from database-* folders
      const dbFolders = fs.readdirSync(JSON_DATABASE_DIR).filter(
        (name) => name.startsWith("database-") && fs.statSync(path.join(JSON_DATABASE_DIR, name)).isDirectory()
      );

      for (const folder of dbFolders) {
        const folderPath = path.join(JSON_DATABASE_DIR, folder);
        const files = fs.readdirSync(folderPath).filter((f) => f.endsWith(".json"));
        for (const file of files) {
          slugs.add(file.replace(".json", ""));
        }
      }

      // Collect v2 slugs from all subdirectories
      collectV2Slugs(JSON_DATABASE_DIR, slugs);
    }
  } catch (error) {
    console.error("[Registry] Failed to list JSON database slugs:", error);
  }

  return Array.from(slugs);
}

export type DataSource = "notion" | "local" | "none";

export interface ConsultantDataResult {
  data: ConsultantTemplateData | null;
  source: DataSource;
  /** True if testimonials came from LinkedIn data (not AI-generated) */
  linkedInTestimonials?: boolean;
}

/**
 * Convert LinkedIn recommendations to testimonials format
 */
function mapRecommendationsToTestimonials(
  recommendations: LinkedInRecommendation[]
): Testimonial[] {
  return recommendations.slice(0, 6).map((rec) => ({
    quote: rec.description,
    author: rec.name,
    role: rec.subtitle,
  }));
}

/**
 * Format date from "2-2025" to "Feb 2025" or "Present"
 */
function formatJobDate(date: string | null, isStillWorking?: boolean): string {
  if (!date || isStillWorking) return "Present";

  const parts = date.split("-");
  if (parts.length !== 2) return date;

  const month = parseInt(parts[0]);
  const year = parts[1];

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return `${months[month - 1] || ""} ${year}`.trim();
}

/**
 * Convert LinkedIn experiences to career items format
 */
function mapExperiencesToCareer(experiences: LinkedInExperience[]): {
  primary: CareerItem[];
  earlier: CareerItem[];
} {
  const items = experiences.map((exp) => {
    const startDate = formatJobDate(exp.jobStartedOn);
    const endDate = formatJobDate(exp.jobEndedOn, exp.jobStillWorking);

    return {
      period: startDate === endDate ? startDate : `${startDate} - ${endDate}`,
      role: exp.title,
      company: exp.companyName,
    };
  });

  // First 3-4 are primary (recent), rest are earlier
  const primaryCount = Math.min(4, Math.ceil(items.length / 2));
  return {
    primary: items.slice(0, primaryCount),
    earlier: items.slice(primaryCount),
  };
}

/**
 * Get consultant data by slug.
 * Tries Notion first, falls back to local files.
 * Also fetches LinkedIn data to populate testimonials and photos directly.
 */
export async function getConsultantData(
  slug: string
): Promise<ConsultantDataResult> {
  // Try Notion first
  try {
    const notionConsultant = await getConsultantBySlug(slug);
    if (notionConsultant?.homepageV1) {
      const data = { ...notionConsultant.homepageV1 };
      let linkedInTestimonials = false;

      // Use Cloudinary-hosted photo (predictable URL from slug)
      const cloudinaryPhoto = `https://res.cloudinary.com/dxg4uslo6/image/upload/consultants/${slug}.jpg`;
      data.hero = { ...data.hero, headshot: cloudinaryPhoto };
      data.bio = { ...data.bio, photo: cloudinaryPhoto };

      // Try to fetch LinkedIn data for direct recommendations and photo
      try {
        const linkedIn = await getLinkedInRecordBySlug(slug);
        if (linkedIn) {
          // Override testimonials with real LinkedIn recommendations
          if (linkedIn.recommendationsReceived.length > 0) {
            const totalCount = linkedIn.recommendationsReceived.length;
            data.testimonials = {
              ...data.testimonials,
              testimonials: mapRecommendationsToTestimonials(
                linkedIn.recommendationsReceived
              ),
              status: "ready",
              _meta: undefined, // Clear AI meta since this is real data
              totalLinkedInCount: totalCount,
            };
            linkedInTestimonials = true;
          }

          // Override headshot with LinkedIn photo if not already set
          if (!data.hero.headshot && linkedIn.profilePicHighQuality) {
            data.hero = {
              ...data.hero,
              headshot: linkedIn.profilePicHighQuality,
            };
          }

          // Override career timeline with LinkedIn experiences
          if (linkedIn.experiences.length > 0) {
            const career = mapExperiencesToCareer(linkedIn.experiences);
            data.bio = {
              ...data.bio,
              careerPrimary: career.primary,
              careerEarlier: career.earlier,
              _meta: undefined, // Clear AI meta since this is real data
            };
          }

          // Use LinkedIn photo for bio if available
          if (!data.bio.photo && linkedIn.profilePicHighQuality) {
            data.bio = {
              ...data.bio,
              photo: linkedIn.profilePicHighQuality,
            };
          }
        }
      } catch (linkedInError) {
        console.error(`[Registry] LinkedIn fetch failed for ${slug}:`, linkedInError);
      }

      return { data, source: "notion", linkedInTestimonials };
    }
  } catch (error) {
    console.error(`[Registry] Notion fetch failed for ${slug}:`, error);
  }

  // Fall back to local .ts files
  const localData = localConsultants[slug];
  if (localData) {
    return { data: localData, source: "local" };
  }

  // Fall back to JSON database files
  const jsonData = loadJsonFromDatabase(slug);
  if (jsonData) {
    return { data: jsonData, source: "local" };
  }

  return { data: null, source: "none" };
}
