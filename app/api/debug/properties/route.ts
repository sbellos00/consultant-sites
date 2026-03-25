import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import { getDatabaseIdFromSlug } from "@/lib/notion/database-mapping";

/**
 * Debug endpoint to view database properties
 * GET /api/debug/properties?slug=o1-ateya-qureshi
 */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "slug required" }, { status: 400 });
  }

  const databaseId = getDatabaseIdFromSlug(slug);
  if (!databaseId) {
    return NextResponse.json({ error: "no database for slug" }, { status: 400 });
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = await notion.databases.retrieve({ database_id: databaseId }) as any;

  // Get property names that might be image-related
  const allProps = Object.keys(db.properties);
  const imageProps = allProps.filter(p =>
    p.toLowerCase().includes('image') ||
    p.toLowerCase().includes('pic') ||
    p.toLowerCase().includes('photo') ||
    p.toLowerCase().includes('profile')
  );

  return NextResponse.json({
    databaseId,
    totalProperties: allProps.length,
    imageRelatedProperties: imageProps,
    allProperties: allProps.sort(),
  });
}
