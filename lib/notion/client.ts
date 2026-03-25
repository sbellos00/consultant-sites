import { Client } from "@notionhq/client";
import { unstable_cache } from "next/cache";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";
import { getDatabaseIdFromSlug } from "./database-mapping";

// Cache TTL: 1 month (content rarely changes, revalidated on-demand via button)
const CACHE_TTL = 60 * 60 * 24 * 30;

function getNotionClient() {
  if (!process.env.NOTION_API_KEY) {
    throw new Error("NOTION_API_KEY is not set");
  }

  return new Client({
    auth: process.env.NOTION_API_KEY,
  });
}

function getDefaultDatabaseId(): string {
  if (!process.env.NOTION_DATABASE_ID) {
    throw new Error("NOTION_DATABASE_ID is not set");
  }
  return process.env.NOTION_DATABASE_ID;
}

// Cache for data source IDs (keyed by database ID)
const dataSourceIdCache = new Map<string, string>();

/**
 * Get the data_source_id for a database (required for SDK v5 / API 2025-09-03)
 * Per the migration guide: First call databases.retrieve() to get the data_source_id,
 * then use that data_source_id with dataSources.query()
 */
async function getDataSourceId(databaseId: string): Promise<string> {
  const cached = dataSourceIdCache.get(databaseId);
  if (cached) {
    return cached;
  }

  const notion = getNotionClient();

  // Retrieve the database to get its data sources
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const database = await notion.databases.retrieve({ database_id: databaseId }) as any;

  // Extract the first data source ID from the database
  // The database object now has a data_sources array in SDK v5
  if (!database.data_sources || database.data_sources.length === 0) {
    throw new Error(`No data sources found for database ${databaseId}`);
  }

  const dataSourceId = database.data_sources[0].id as string;
  dataSourceIdCache.set(databaseId, dataSourceId);
  console.log(`[Notion] Cached data_source_id: ${dataSourceId} for database: ${databaseId}`);

  return dataSourceId;
}

export interface NotionConsultant {
  slug: string;
  name: string;
  homepageV1: ConsultantTemplateData | null;
  published: boolean;
}

/**
 * Fetch all published consultants from Notion (uses default database)
 * Note: With 47 databases, this only queries the default. For specific consultants, use getConsultantBySlug.
 */
export async function getConsultantsFromNotion(): Promise<NotionConsultant[]> {
  try {
    const notion = getNotionClient();
    const defaultDbId = getDefaultDatabaseId();
    const dataSourceId = await getDataSourceId(defaultDbId);
    
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Published",
        checkbox: {
          equals: true,
        },
      },
    });

    const consultants: NotionConsultant[] = [];

    for (const page of response.results) {
      if (!("properties" in page)) continue;

      // Cast to any to access properties safely without complex type guards for this MVP
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const properties = page.properties as any;

      // Extract Name (title property)
      const nameProperty = properties["Name"];
      const name =
        nameProperty?.type === "title"
          ? nameProperty.title[0]?.plain_text ?? ""
          : "";

      // Extract Slug (rich_text property)
      const slugProperty = properties["Slug"];
      const slug =
        slugProperty?.type === "rich_text"
          ? slugProperty.rich_text[0]?.plain_text ?? ""
          : "";

      // Extract site config - try site_config first, fall back to Homepage v1
      let homepageV1: ConsultantTemplateData | null = null;

      // Try site_config first (new field from AI generation)
      const siteConfigProperty = properties["site_config"];
      if (siteConfigProperty?.type === "rich_text") {
        const jsonString = siteConfigProperty.rich_text
          .map((block: { plain_text: string }) => block.plain_text)
          .join("");

        if (jsonString) {
          try {
            homepageV1 = JSON.parse(jsonString) as ConsultantTemplateData;
          } catch (e) {
            console.error(`Failed to parse site_config JSON for ${name}:`, e);
          }
        }
      }

      // Fall back to Homepage v1 (legacy field)
      if (!homepageV1) {
        const homepageV1Property = properties["Homepage v1"];
        if (homepageV1Property?.type === "rich_text") {
          const jsonString = homepageV1Property.rich_text
            .map((block: { plain_text: string }) => block.plain_text)
            .join("");

          if (jsonString) {
            try {
              homepageV1 = JSON.parse(jsonString) as ConsultantTemplateData;
            } catch (e) {
              console.error(`Failed to parse Homepage v1 JSON for ${name}:`, e);
            }
          }
        }
      }

      // Extract Published (checkbox property)
      const publishedProperty = properties["Published"];
      const published =
        publishedProperty?.type === "checkbox"
          ? publishedProperty.checkbox
          : false;

      if (slug) {
        consultants.push({
          slug,
          name,
          homepageV1,
          published,
        });
      }
    }

    return consultants;
  } catch (error) {
    console.error("Failed to fetch consultants from Notion:", error);
    return [];
  }
}

/**
 * Fetch a single consultant by slug from Notion (uncached, internal use)
 * Uses prefix routing: slug like "c21-john-smith" → Closed_21 database
 * Searches by generated_slug field for exact matching
 */
async function fetchConsultantBySlug(
  slug: string
): Promise<NotionConsultant | null> {
  try {
    // Get database ID from slug prefix (e.g., "c21-john-smith" → Closed_21 database)
    const databaseId = getDatabaseIdFromSlug(slug);
    if (!databaseId) {
      console.error(`[Notion] No database mapping found for slug: ${slug}`);
      return null;
    }

    const notion = getNotionClient();
    const dataSourceId = await getDataSourceId(databaseId);

    // Search by generated_slug field (exact match)
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        and: [
          {
            property: "generated_slug",
            rich_text: {
              equals: slug,
            },
          },
          {
            property: "Published",
            checkbox: {
              equals: true,
            },
          },
        ],
      },
      page_size: 1,
    });

    if (response.results.length === 0) {
      return null;
    }

    const page = response.results[0];
    if (!("properties" in page)) return null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const properties = page.properties as any;

    // Extract Name
    const nameProperty = properties["Name"];
    const name =
      nameProperty?.type === "title"
        ? nameProperty.title[0]?.plain_text ?? ""
        : "";

    // Extract site config - try site_config first, fall back to Homepage v1
    let homepageV1: ConsultantTemplateData | null = null;

    // Try site_config first (new field from AI generation)
    const siteConfigProperty = properties["site_config"];
    if (siteConfigProperty?.type === "rich_text") {
      const jsonString = siteConfigProperty.rich_text
        .map((block: { plain_text: string }) => block.plain_text)
        .join("");

      if (jsonString) {
        try {
          homepageV1 = JSON.parse(jsonString) as ConsultantTemplateData;
        } catch (e) {
          console.error(`Failed to parse site_config JSON for ${name}:`, e);
        }
      }
    }

    // Fall back to Homepage v1 (legacy field)
    if (!homepageV1) {
      const homepageV1Property = properties["Homepage v1"];
      if (homepageV1Property?.type === "rich_text") {
        const jsonString = homepageV1Property.rich_text
          .map((block: { plain_text: string }) => block.plain_text)
          .join("");

        if (jsonString) {
          try {
            homepageV1 = JSON.parse(jsonString) as ConsultantTemplateData;
          } catch (e) {
            console.error(`Failed to parse Homepage v1 JSON for ${name}:`, e);
          }
        }
      }
    }

    return {
      slug,
      name,
      homepageV1,
      published: true,
    };
  } catch (error) {
    console.error(`Failed to fetch consultant ${slug} from Notion:`, error);
    return null;
  }
}

/**
 * Fetch a single consultant by slug from Notion (cached)
 * Cache is tagged with `consultant:<slug>` for on-demand revalidation
 */
export async function getConsultantBySlug(
  slug: string
): Promise<NotionConsultant | null> {
  const getCached = unstable_cache(
    async () => fetchConsultantBySlug(slug),
    [`consultant-${slug}`],
    {
      tags: [`consultant:${slug}`],
      revalidate: CACHE_TTL,
    }
  );
  return getCached();
}
