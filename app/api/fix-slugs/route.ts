import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";

/**
 * Fix generated_slug for existing records that already have site_config
 *
 * POST /api/fix-slugs
 * Body: { databaseId, prefix, names: ["Edwith Théogène", "Reyna J. Peña", ...] }
 */
export async function POST(request: NextRequest) {
  const { databaseId, prefix, names } = await request.json();

  if (!databaseId || !prefix || !names?.length) {
    return NextResponse.json(
      { error: "databaseId, prefix, and names array required" },
      { status: 400 }
    );
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // Get data source ID
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  const results: { name: string; slug: string; success: boolean; error?: string }[] = [];

  for (const name of names) {
    try {
      // Find the record by name
      const response = await notion.dataSources.query({
        data_source_id: dataSourceId,
        filter: {
          property: "Name",
          title: { equals: name },
        },
        page_size: 1,
      });

      if (response.results.length === 0) {
        results.push({ name, slug: "", success: false, error: "Not found" });
        continue;
      }

      const pageId = response.results[0].id;

      // Compute slug from name
      const slug = `${prefix}-${nameToSlugPart(name)}`;

      // Write generated_slug
      await notion.pages.update({
        page_id: pageId,
        properties: {
          generated_slug: {
            rich_text: [{ text: { content: slug } }],
          },
        },
      });

      console.log(`[FixSlugs] ${name} → ${slug}`);
      results.push({ name, slug, success: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      results.push({ name, slug: "", success: false, error: message });
    }
  }

  return NextResponse.json({
    total: names.length,
    success: results.filter((r) => r.success).length,
    results,
  });
}

function nameToSlugPart(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
