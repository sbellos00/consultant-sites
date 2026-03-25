import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import { getDatabaseIdFromSlug, extractPrefixFromSlug } from "@/lib/notion/database-mapping";

/**
 * Debug: Check record existence and Published status
 * GET /api/debug/check-record?slug=o1-charlie-smith
 */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "slug required" }, { status: 400 });
  }

  const databaseId = getDatabaseIdFromSlug(slug);
  if (!databaseId) {
    return NextResponse.json({ error: "no db mapping" }, { status: 400 });
  }

  // Extract name from slug
  const prefix = extractPrefixFromSlug(slug);
  const namePart = slug.slice((prefix?.length || 0) + 1);
  const searchName = namePart
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  // Query by name (no filter on Published)
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      property: "Name",
      title: { contains: searchName },
    },
    page_size: 1,
  });

  if (response.results.length === 0) {
    return NextResponse.json({ error: "not found", searchName }, { status: 404 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page = response.results[0] as any;
  const props = page.properties;

  // Check Slug and Published property types and values
  return NextResponse.json({
    searchName,
    pageId: page.id,
    slug: {
      type: props["Slug"]?.type,
      value: props["Slug"]?.formula?.string || props["Slug"]?.rich_text?.[0]?.plain_text,
    },
    published: {
      type: props["Published"]?.type,
      value: props["Published"]?.checkbox || props["Published"]?.formula?.boolean,
    },
    siteConfigExists: !!(props["site_config"]?.rich_text?.length > 0),
  });
}
