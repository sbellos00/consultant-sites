import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Batch revalidation endpoint for multiple consultant pages.
 *
 * POST /api/revalidate-batch
 * Body: { slugs: ["o1-jeff-taylor", "o1-charlie-smith", ...] }
 */
export async function POST(request: NextRequest) {
  const { slugs } = await request.json();

  if (!slugs || !Array.isArray(slugs)) {
    return NextResponse.json({ error: "slugs array required" }, { status: 400 });
  }

  console.log(`[Revalidate] Clearing cache for ${slugs.length} consultants...`);

  const results: { slug: string; revalidated: boolean }[] = [];

  for (const slug of slugs) {
    try {
      revalidateTag(`consultant:${slug}`, { expire: 0 });
      results.push({ slug, revalidated: true });
    } catch (error) {
      console.error(`[Revalidate] Failed for ${slug}:`, error);
      results.push({ slug, revalidated: false });
    }
  }

  return NextResponse.json({
    total: slugs.length,
    revalidated: results.filter((r) => r.revalidated).length,
    results,
  });
}
