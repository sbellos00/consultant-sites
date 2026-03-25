import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";

/**
 * Regenerate generated_slug for ALL records in a database
 *
 * POST /api/fix-slugs-all
 * Body: { databaseId, prefix }
 */
export async function POST(request: NextRequest) {
  const { databaseId, prefix } = await request.json();

  if (!databaseId || !prefix) {
    return NextResponse.json(
      { error: "databaseId and prefix required" },
      { status: 400 }
    );
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  if (!dataSourceId) {
    return NextResponse.json({ error: "No data source found" }, { status: 400 });
  }

  const results: { name: string; slug: string; success: boolean; error?: string }[] = [];

  // Paginate through all records
  let hasMore = true;
  let startCursor: string | undefined;

  while (hasMore) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: any = await notion.dataSources.query({
      data_source_id: dataSourceId,
      page_size: 100,
      start_cursor: startCursor,
    });

    for (const page of response.results) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const props = (page as any).properties;
        const name = props["Name"]?.title?.[0]?.plain_text ?? "";

        if (!name) {
          results.push({ name: "(empty)", slug: "", success: false, error: "No name" });
          continue;
        }

        const slug = `${prefix}-${nameToSlugPart(name)}`;

        await notion.pages.update({
          page_id: page.id,
          properties: {
            generated_slug: {
              rich_text: [{ text: { content: slug } }],
            },
          },
        });

        console.log(`[FixSlugsAll] ${name} → ${slug}`);
        results.push({ name, slug, success: true });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        results.push({ name: "unknown", slug: "", success: false, error: message });
      }
    }

    hasMore = response.has_more;
    startCursor = response.next_cursor;
  }

  return NextResponse.json({
    total: results.length,
    success: results.filter((r) => r.success).length,
    failed: results.filter((r) => !r.success).length,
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
