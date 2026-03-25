import { Client } from "@notionhq/client";
import type {
  LinkedInRecordRaw,
  LinkedInRecord,
  LinkedInExperience,
  LinkedInEducation,
  LinkedInRecommendation,
  LinkedInSkill,
  LinkedInPublication,
  LinkedInCertificate,
  LinkedInLanguage,
  GenerationStatus,
} from "./linkedin-types";
import { getDatabaseIdFromSlug, extractPrefixFromSlug } from "./database-mapping";

// =====================================
// NOTION CLIENT SETUP
// =====================================

function getNotionClient(): Client {
  if (!process.env.NOTION_API_KEY) {
    throw new Error("NOTION_API_KEY is not set");
  }
  return new Client({ auth: process.env.NOTION_API_KEY });
}

// Default database ID (Open_9 for testing)
const DEFAULT_DATABASE_ID = "2c9e76809dce80c8847ccf81db77c27d";

// Cache data source IDs per database
const dataSourceCache = new Map<string, string>();

/**
 * Get the data_source_id for a database (required for Notion SDK v5)
 */
async function getDataSourceId(databaseId: string): Promise<string> {
  const cached = dataSourceCache.get(databaseId);
  if (cached) {
    return cached;
  }

  const notion = getNotionClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const database = (await notion.databases.retrieve({
    database_id: databaseId,
  })) as any;

  if (!database.data_sources || database.data_sources.length === 0) {
    throw new Error(`No data sources found for database ${databaseId}`);
  }

  const dataSourceId = database.data_sources[0].id as string;
  dataSourceCache.set(databaseId, dataSourceId);
  console.log(`[LinkedIn] Cached data_source_id: ${dataSourceId} for database: ${databaseId}`);

  return dataSourceId;
}

// =====================================
// JSON PARSING HELPERS
// =====================================

function safeJsonParse<T>(jsonString: string | null | undefined, fallback: T): T {
  if (!jsonString) return fallback;
  try {
    return JSON.parse(jsonString) as T;
  } catch {
    // The LinkedIn data is Python-style: {'key': 'value', 'desc': "text with 'quotes'"}
    // It mixes single and double quotes in ways that break simple regex fixes.
    // Use Function constructor to evaluate as JavaScript object literal (safe for data-only strings)
    try {
      // Replace Python keywords first
      let fixed = jsonString;
      fixed = fixed.replace(/\bNone\b/g, 'null');
      fixed = fixed.replace(/\bTrue\b/g, 'true');
      fixed = fixed.replace(/\bFalse\b/g, 'false');

      // Evaluate as JS (the string is array/object literal syntax)
      // This is safe because the data comes from our own Notion database
      const fn = new Function(`return ${fixed}`);
      const result = fn();

      // Convert to proper JSON and back to ensure clean object
      return JSON.parse(JSON.stringify(result)) as T;
    } catch {
      return fallback;
    }
  }
}

function parseLinkedInRecord(raw: LinkedInRecordRaw): LinkedInRecord {
  return {
    id: raw.id,

    // Core identity (normalize property names)
    name: raw.Name || "",
    firstName: raw["First Name"] || "",
    lastName: raw["Last Name"] || "",
    headline: raw.headline || "",
    location: raw.addressWithCountry || "",

    // Current role
    jobTitle: raw["Job Title"] || "",
    companyName: raw["Company Name"] || "",
    companyCleanedName: raw["Company Cleaned Name"] || "",
    companyDescription: raw["Company Description"] || "",
    companyIndustry: raw["Company Industry"] || "",
    companyLinkedinUrl: raw["Company Linkedin Id Url"] || "",
    companyProfilePicture: raw["Company Profile Picture"] || "",
    companyWebsite: raw.companyWebsite || "",
    titleDescription: raw["Title Description"] || "",
    monthsInPosition: raw["Months In Position"] || 0,
    currentJobDuration: raw.currentJobDuration || "",
    jobStartedOn: raw.jobStartedOn || "",
    currentPositionsCount: raw["Current Positions Count"] || 0,

    // Profile content
    about: raw.about || "",
    summary: raw.Summary || "",

    // Images
    profileImageUrl: raw["Profile Image Url"] || "",
    profilePicHighQuality: raw.profilePicHighQuality || "",

    // URLs
    linkedinIdUrl: raw["Linkedin Id Url"] || "",
    linkedinPublicUrl: raw.linkedinPublicUrl || "",
    salesNavigatorUrl: raw["Sales Navigator Profile Url"] || "",

    // Contact
    email: raw.email || "",
    phone: raw.mobileNumber || "",

    // Stats
    totalExperienceYears: raw.totalExperienceYears || 0,
    firstRoleYear: raw.firstRoleYear || 0,
    totalRecommendationsReceived: raw.totalRecommendationsReceived || 0,
    totalRecommendationsGiven: raw.totalRecommendationsGiven || 0,

    // Flags
    isPremium: raw.isPremium === "__YES__",
    isCreator: raw.isCreator === "__YES__",
    isJobSeeker: raw.isJobSeeker === "__YES__",
    isRetired: raw.isRetired === "__YES__",

    // Parse JSON arrays
    experiences: safeJsonParse<LinkedInExperience[]>(raw.experiences, []),
    educations: safeJsonParse<LinkedInEducation[]>(raw.educations, []),
    recommendationsReceived: safeJsonParse<LinkedInRecommendation[]>(
      raw.recommendationsReceived,
      []
    ),
    skills: safeJsonParse<LinkedInSkill[]>(raw.skills, []),
    publications: safeJsonParse<LinkedInPublication[]>(raw.publications, []),
    certificates: safeJsonParse<LinkedInCertificate[]>(
      raw.licenseAndCertificates,
      []
    ),
    languages: safeJsonParse<LinkedInLanguage[]>(raw.languages, []),
  };
}

// =====================================
// PROPERTY EXTRACTION HELPERS
// =====================================

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractText(prop: any): string {
  if (!prop) return "";
  if (prop.type === "title") {
    return prop.title?.[0]?.plain_text ?? "";
  }
  if (prop.type === "rich_text") {
    return prop.rich_text?.map((b: { plain_text: string }) => b.plain_text).join("") ?? "";
  }
  if (prop.type === "url") {
    return prop.url ?? "";
  }
  if (prop.type === "email") {
    return prop.email ?? "";
  }
  if (prop.type === "phone_number") {
    return prop.phone_number ?? "";
  }
  if (prop.type === "select") {
    return prop.select?.name ?? "";
  }
  if (prop.type === "files") {
    // Handle file/image properties - get first file URL
    const file = prop.files?.[0];
    if (file?.type === "external") {
      return file.external?.url ?? "";
    }
    if (file?.type === "file") {
      return file.file?.url ?? "";
    }
    return "";
  }
  return "";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractNumber(prop: any): number {
  if (!prop) return 0;
  if (prop.type === "number") {
    return prop.number ?? 0;
  }
  return 0;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractCheckbox(prop: any): string {
  if (!prop) return "__NO__";
  if (prop.type === "checkbox") {
    return prop.checkbox ? "__YES__" : "__NO__";
  }
  return "__NO__";
}

/**
 * Parse Notion page results into LinkedInRecord array
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseRecordsFromResponse(results: any[]): LinkedInRecord[] {
  const records: LinkedInRecord[] = [];

  for (const page of results) {
    if (!("properties" in page)) continue;
    const props = page.properties;

    const raw: LinkedInRecordRaw = {
      id: page.id,
      Name: extractText(props["Name"]),
      "First Name": extractText(props["First Name"]),
      "Last Name": extractText(props["Last Name"]),
      headline: extractText(props["headline"]),
      addressWithCountry: extractText(props["addressWithCountry"]),
      "Job Title": extractText(props["Job Title"]),
      "Company Name": extractText(props["Company Name"]),
      "Company Cleaned Name": extractText(props["Company Cleaned Name"]),
      "Company Description": extractText(props["Company Description"]),
      "Company Industry": extractText(props["Company Industry"]),
      "Company Linkedin Id Url": extractText(props["Company Linkedin Id Url"]),
      "Company Profile Picture": extractText(props["Company Profile Picture"]),
      companyWebsite: extractText(props["companyWebsite"]),
      "Title Description": extractText(props["Title Description"]),
      "Months In Position": extractNumber(props["Months In Position"]),
      currentJobDuration: extractText(props["currentJobDuration"]),
      jobStartedOn: extractText(props["jobStartedOn"]),
      "Current Positions Count": extractNumber(props["Current Positions Count"]),
      about: extractText(props["about"]),
      Summary: extractText(props["Summary"]),
      "Profile Image Url": extractText(props["Profile Image Url"]),
      profilePicHighQuality: extractText(props["profilePicHighQuality"]),
      "Linkedin Id Url": extractText(props["Linkedin Id Url"]),
      linkedinPublicUrl: extractText(props["linkedinPublicUrl"]),
      "Sales Navigator Profile Url": extractText(props["Sales Navigator Profile Url"]),
      email: extractText(props["email"]),
      mobileNumber: extractText(props["mobileNumber"]),
      totalExperienceYears: extractNumber(props["totalExperienceYears"]),
      firstRoleYear: extractNumber(props["firstRoleYear"]),
      totalRecommendationsReceived: extractNumber(props["totalRecommendationsReceived"]),
      totalRecommendationsGiven: extractNumber(props["totalRecommendationsGiven"]),
      isPremium: extractCheckbox(props["isPremium"]),
      isCreator: extractCheckbox(props["isCreator"]),
      isJobSeeker: extractCheckbox(props["isJobSeeker"]),
      isRetired: extractCheckbox(props["isRetired"]),
      experiences: extractText(props["experiences"]),
      educations: extractText(props["educations"]),
      recommendationsReceived: extractText(props["recommendationsReceived"]),
      recommendations: extractText(props["recommendations"]),
      skills: extractText(props["skills"]),
      publications: extractText(props["publications"]),
      licenseAndCertificates: extractText(props["licenseAndCertificates"]),
      languages: extractText(props["languages"]),
      volunteerAndAwards: extractText(props["volunteerAndAwards"]),
      patents: extractText(props["patents"]),
      updates: extractText(props["updates"]),
      creatorWebsite: extractText(props["creatorWebsite"]),
    };

    records.push(parseLinkedInRecord(raw));
  }

  return records;
}

// =====================================
// FETCH FUNCTIONS
// =====================================

/**
 * Fetch a single LinkedIn record by Notion page ID
 */
export async function getLinkedInRecordById(
  pageId: string
): Promise<LinkedInRecord | null> {
  try {
    const notion = getNotionClient();

    // Fetch the page directly by ID
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const page = (await notion.pages.retrieve({ page_id: pageId })) as any;

    if (!page.properties) {
      return null;
    }

    const props = page.properties;

    const raw: LinkedInRecordRaw = {
      id: page.id,
      Name: extractText(props["Name"]),
      "First Name": extractText(props["First Name"]),
      "Last Name": extractText(props["Last Name"]),
      headline: extractText(props["headline"]),
      addressWithCountry: extractText(props["addressWithCountry"]),
      "Job Title": extractText(props["Job Title"]),
      "Company Name": extractText(props["Company Name"]),
      "Company Cleaned Name": extractText(props["Company Cleaned Name"]),
      "Company Description": extractText(props["Company Description"]),
      "Company Industry": extractText(props["Company Industry"]),
      "Company Linkedin Id Url": extractText(props["Company Linkedin Id Url"]),
      "Company Profile Picture": extractText(props["Company Profile Picture"]),
      companyWebsite: extractText(props["companyWebsite"]),
      "Title Description": extractText(props["Title Description"]),
      "Months In Position": extractNumber(props["Months In Position"]),
      currentJobDuration: extractText(props["currentJobDuration"]),
      jobStartedOn: extractText(props["jobStartedOn"]),
      "Current Positions Count": extractNumber(props["Current Positions Count"]),
      about: extractText(props["about"]),
      Summary: extractText(props["Summary"]),
      "Profile Image Url": extractText(props["Profile Image Url"]),
      profilePicHighQuality: extractText(props["profilePicHighQuality"]),
      "Linkedin Id Url": extractText(props["Linkedin Id Url"]),
      linkedinPublicUrl: extractText(props["linkedinPublicUrl"]),
      "Sales Navigator Profile Url": extractText(props["Sales Navigator Profile Url"]),
      email: extractText(props["email"]),
      mobileNumber: extractText(props["mobileNumber"]),
      totalExperienceYears: extractNumber(props["totalExperienceYears"]),
      firstRoleYear: extractNumber(props["firstRoleYear"]),
      totalRecommendationsReceived: extractNumber(props["totalRecommendationsReceived"]),
      totalRecommendationsGiven: extractNumber(props["totalRecommendationsGiven"]),
      isPremium: extractCheckbox(props["isPremium"]),
      isCreator: extractCheckbox(props["isCreator"]),
      isJobSeeker: extractCheckbox(props["isJobSeeker"]),
      isRetired: extractCheckbox(props["isRetired"]),
      experiences: extractText(props["experiences"]),
      educations: extractText(props["educations"]),
      recommendationsReceived: extractText(props["recommendationsReceived"]),
      recommendations: extractText(props["recommendations"]),
      skills: extractText(props["skills"]),
      publications: extractText(props["publications"]),
      licenseAndCertificates: extractText(props["licenseAndCertificates"]),
      languages: extractText(props["languages"]),
      volunteerAndAwards: extractText(props["volunteerAndAwards"]),
      patents: extractText(props["patents"]),
      updates: extractText(props["updates"]),
      creatorWebsite: extractText(props["creatorWebsite"]),
    };

    return parseLinkedInRecord(raw);
  } catch (error) {
    console.error(`Failed to fetch LinkedIn record ${pageId}:`, error);
    return null;
  }
}

/**
 * Fetch all LinkedIn records from a specific database
 */
export async function getAllLinkedInRecords(
  databaseId: string = DEFAULT_DATABASE_ID,
  limit?: number
): Promise<LinkedInRecord[]> {
  try {
    const notion = getNotionClient();
    const dataSourceId = await getDataSourceId(databaseId);

    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      page_size: limit || 100,
    });

    return parseRecordsFromResponse(response.results);
  } catch (error) {
    console.error(`Failed to fetch all records from ${databaseId}:`, error);
    return [];
  }
}

/**
 * Fetch LinkedIn records by generation status from a specific database
 */
export async function getLinkedInRecordsByStatus(
  status: GenerationStatus,
  databaseId: string = DEFAULT_DATABASE_ID
): Promise<LinkedInRecord[]> {
  try {
    const notion = getNotionClient();
    const dataSourceId = await getDataSourceId(databaseId);

    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Generation Status",
        select: {
          equals: status,
        },
      },
    });

    return parseRecordsFromResponse(response.results);
  } catch (error) {
    console.error(`Failed to fetch records by status ${status}:`, error);
    return [];
  }
}

/**
 * Fetch the raw photo URL directly from a Notion page
 * Handles various property types (url, rich_text, files)
 */
export async function getPhotoUrlFromPage(pageId: string): Promise<string | null> {
  try {
    const notion = getNotionClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const page = await notion.pages.retrieve({ page_id: pageId }) as any;
    const props = page.properties;

    // Try profilePicHighQuality first, then Profile Image Url
    for (const propName of ["profilePicHighQuality", "Profile Image Url"]) {
      const prop = props[propName];
      if (!prop) continue;

      // Handle different property types
      if (prop.type === "url" && prop.url) {
        return prop.url;
      }
      if (prop.type === "rich_text" && prop.rich_text?.length > 0) {
        const text = prop.rich_text.map((b: { plain_text: string }) => b.plain_text).join("");
        if (text.startsWith("http")) return text;
      }
      if (prop.type === "files" && prop.files?.length > 0) {
        const file = prop.files[0];
        if (file.type === "external") return file.external?.url;
        if (file.type === "file") return file.file?.url;
      }
    }

    return null;
  } catch (error) {
    console.error(`[LinkedIn] Failed to fetch photo for ${pageId}:`, error);
    return null;
  }
}

/**
 * Find a LinkedIn record by slug (e.g., "o1-ateya-qureshi")
 * Extracts database from prefix and searches by first + last name
 * Used for generation - matches against full name from slug
 */
export async function getLinkedInRecordBySlug(
  slug: string
): Promise<LinkedInRecord | null> {
  try {
    // Extract database ID from prefix
    const databaseId = getDatabaseIdFromSlug(slug);
    if (!databaseId) {
      console.error(`[LinkedIn] No database mapping for slug: ${slug}`);
      return null;
    }

    // Extract name parts from slug (e.g., "john-rozanski" -> ["John", "Rozanski"])
    const prefix = extractPrefixFromSlug(slug);
    const namePart = slug.slice((prefix?.length || 0) + 1);
    const nameParts = namePart.split("-").map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1)
    );

    // Use first + last name for more specific search
    const firstName = nameParts[0];
    const lastName = nameParts[nameParts.length - 1];
    const searchName = nameParts.length > 1 ? `${firstName}` : firstName;

    console.log(`[LinkedIn] Searching for "${searchName}" (last: ${lastName}) in database ${databaseId}`);

    const notion = getNotionClient();
    const dataSourceId = await getDataSourceId(databaseId);

    // Search by first name, then filter by last name
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Name",
        title: {
          contains: searchName,
        },
      },
      page_size: 10,
    });

    if (response.results.length === 0) {
      console.log(`[LinkedIn] No record found for "${searchName}"`);
      return null;
    }

    const records = parseRecordsFromResponse(response.results);

    // Find best match - prefer records where last name matches
    if (nameParts.length > 1) {
      for (const record of records) {
        const recordLastName = record.name.split(" ").pop()?.toLowerCase() || "";
        if (recordLastName === lastName.toLowerCase()) {
          console.log(`[LinkedIn] Found match: ${record.name}`);
          return record;
        }
      }
    }

    // Fallback to first result
    return records[0] || null;
  } catch (error) {
    console.error(`[LinkedIn] Failed to find record by slug ${slug}:`, error);
    return null;
  }
}

// =====================================
// WRITE FUNCTIONS
// =====================================

/**
 * Write the generated slug to the Notion page
 */
export async function writeGeneratedSlug(
  pageId: string,
  slug: string
): Promise<boolean> {
  try {
    const notion = getNotionClient();
    await notion.pages.update({
      page_id: pageId,
      properties: {
        generated_slug: {
          rich_text: [{ text: { content: slug } }],
        },
      },
    });
    return true;
  } catch (error) {
    console.error(`Failed to write slug for ${pageId}:`, error);
    return false;
  }
}

/**
 * Update the generation status of a LinkedIn record
 */
export async function updateGenerationStatus(
  pageId: string,
  status: GenerationStatus,
  errorMessage?: string
): Promise<boolean> {
  try {
    const notion = getNotionClient();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const properties: any = {
      "Generation Status": {
        select: { name: status },
      },
    };

    if (errorMessage) {
      properties["Error Message"] = {
        rich_text: [{ text: { content: errorMessage.slice(0, 2000) } }],
      };
    }

    if (status === "complete") {
      properties["Generated At"] = {
        date: { start: new Date().toISOString() },
      };
      // Auto-publish on successful generation
      properties["Published"] = {
        checkbox: true,
      };
    }

    await notion.pages.update({
      page_id: pageId,
      properties,
    });

    return true;
  } catch (error) {
    console.error(`Failed to update status for ${pageId}:`, error);
    return false;
  }
}

/**
 * Write site_config JSON to the Notion page
 */
export async function writeSiteConfig(
  pageId: string,
  siteConfig: object
): Promise<boolean> {
  try {
    const notion = getNotionClient();
    const jsonString = JSON.stringify(siteConfig, null, 2);

    // Notion rich_text has a 2000 char limit per block
    // For large JSON, we need to split into chunks
    const chunks: { text: { content: string } }[] = [];
    for (let i = 0; i < jsonString.length; i += 2000) {
      chunks.push({ text: { content: jsonString.slice(i, i + 2000) } });
    }

    await notion.pages.update({
      page_id: pageId,
      properties: {
        site_config: {
          rich_text: chunks,
        },
      },
    });

    return true;
  } catch (error) {
    console.error(`Failed to write site_config for ${pageId}:`, error);
    return false;
  }
}

/**
 * Write project_brief text to the Notion page
 */
export async function writeProjectBrief(
  pageId: string,
  projectBrief: string
): Promise<boolean> {
  try {
    const notion = getNotionClient();

    // Split into chunks if needed
    const chunks: { text: { content: string } }[] = [];
    for (let i = 0; i < projectBrief.length; i += 2000) {
      chunks.push({ text: { content: projectBrief.slice(i, i + 2000) } });
    }

    await notion.pages.update({
      page_id: pageId,
      properties: {
        project_brief: {
          rich_text: chunks,
        },
      },
    });

    return true;
  } catch (error) {
    console.error(`Failed to write project_brief for ${pageId}:`, error);
    return false;
  }
}
