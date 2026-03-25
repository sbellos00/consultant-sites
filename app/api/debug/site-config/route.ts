import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import { getDatabaseIdFromSlug } from "@/lib/notion/database-mapping";

/**
 * Debug endpoint to view site_config from Notion (bypasses cache)
 * GET /api/debug/site-config?slug=o1-charlie-smith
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
  const prefix = slug.match(/^([oc]\d+)-/)?.[1];
  const namePart = prefix ? slug.slice(prefix.length + 1) : slug;
  const searchName = namePart
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  // Query with Name and Published filter
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      and: [
        { property: "Name", title: { contains: searchName } },
        { property: "Published", checkbox: { equals: true } },
      ],
    },
    page_size: 1,
  });

  if (response.results.length === 0) {
    return NextResponse.json({
      error: "not found",
      searchName,
      databaseId,
    }, { status: 404 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page = response.results[0] as any;
  const props = page.properties;

  // Parse site_config
  const siteConfigProp = props["site_config"];
  let siteConfig = null;
  if (siteConfigProp?.type === "rich_text") {
    const jsonString = siteConfigProp.rich_text
      .map((b: { plain_text: string }) => b.plain_text)
      .join("");
    if (jsonString) {
      try {
        siteConfig = JSON.parse(jsonString);
      } catch (e) {
        return NextResponse.json({ error: "parse error", e: String(e) });
      }
    }
  }

  return NextResponse.json({
    slug,
    searchName,
    pageId: page.id,
    heroHeadshot: siteConfig?.hero?.headshot?.slice(0, 80),
    bioPhoto: siteConfig?.bio?.photo?.slice(0, 80),
  });
}
