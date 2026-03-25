import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";

/**
 * Fix generated_slug by searching first name (for names with accents)
 *
 * POST /api/fix-slugs-by-firstname
 * Body: { databaseId, prefix, firstNames: ["Edwith", "Reyna"] }
 */
export async function POST(request: NextRequest) {
  const { databaseId, prefix, firstNames } = await request.json();

  if (!databaseId || !prefix || !firstNames?.length) {
    return NextResponse.json(
      { error: "databaseId, prefix, and firstNames array required" },
      { status: 400 }
    );
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  const results: { firstName: string; fullName: string; slug: string; success: boolean }[] = [];

  for (const firstName of firstNames) {
    try {
      // Find by first name
      const response = await notion.dataSources.query({
        data_source_id: dataSourceId,
        filter: {
          property: "Name",
          title: { contains: firstName },
        },
        page_size: 1,
      });

      if (response.results.length === 0) {
        results.push({ firstName, fullName: "", slug: "", success: false });
        continue;
      }

      const page = response.results[0];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const props = (page as any).properties;
      const fullName = props["Name"]?.title?.[0]?.plain_text ?? "";
      const pageId = page.id;

      // Compute slug from full name
      const slug = `${prefix}-${nameToSlugPart(fullName)}`;

      // Write generated_slug
      await notion.pages.update({
        page_id: pageId,
        properties: {
          generated_slug: {
            rich_text: [{ text: { content: slug } }],
          },
        },
      });

      console.log(`[FixSlugs] ${fullName} → ${slug}`);
      results.push({ firstName, fullName, slug, success: true });
    } catch (error) {
      console.error(error);
      results.push({ firstName, fullName: "", slug: "", success: false });
    }
  }

  return NextResponse.json({ results });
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
