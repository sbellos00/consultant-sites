import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import { getDatabaseIdFromSlug, extractPrefixFromSlug } from "@/lib/notion/database-mapping";
import { getPhotoUrlFromPage } from "@/lib/notion/linkedin-client";

/**
 * Debug endpoint to view raw Notion property data
 * GET /api/debug/linkedin?slug=o1-ateya-qureshi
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

  // Get data source ID
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;
  const dataSourceId = db.data_sources?.[0]?.id;

  // Query for the record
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
  const pageId = page.id;

  // Also test getPhotoUrlFromPage
  const photoFromHelper = await getPhotoUrlFromPage(pageId);

  // Return raw property data for image fields
  return NextResponse.json({
    name: searchName,
    pageId,
    photoFromHelper,
    profilePicHighQuality: {
      raw: props["profilePicHighQuality"],
      type: props["profilePicHighQuality"]?.type,
    },
    profileImageUrl: {
      raw: props["Profile Image Url"],
      type: props["Profile Image Url"]?.type,
    },
  });
}
