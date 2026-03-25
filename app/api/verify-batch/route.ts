import { NextRequest, NextResponse } from "next/server";
import { getConsultantBySlug } from "@/lib/notion/client";

/**
 * Verify which consultant pages are actually live
 *
 * POST /api/verify-batch
 * Body: { slugs: ["o1-jeff-taylor", "o1-charlie-smith", ...] }
 */
export async function POST(request: NextRequest) {
  const { slugs } = await request.json();

  if (!slugs || !Array.isArray(slugs)) {
    return NextResponse.json({ error: "slugs array required" }, { status: 400 });
  }

  console.log(`[Verify] Checking ${slugs.length} consultants...`);

  const results: {
    slug: string;
    status: "live" | "not_found" | "no_data" | "error";
    hasPhoto: boolean;
    name?: string;
  }[] = [];

  for (const slug of slugs) {
    try {
      const consultant = await getConsultantBySlug(slug);

      if (!consultant) {
        results.push({ slug, status: "not_found", hasPhoto: false });
      } else if (!consultant.homepageV1) {
        results.push({ slug, status: "no_data", hasPhoto: false, name: consultant.name });
      } else {
        const hasPhoto = !!(
          consultant.homepageV1.hero?.headshot ||
          consultant.homepageV1.bio?.photo
        );
        results.push({
          slug,
          status: "live",
          hasPhoto,
          name: consultant.name
        });
      }
    } catch (error) {
      results.push({ slug, status: "error", hasPhoto: false });
    }
  }

  const live = results.filter(r => r.status === "live");
  const notFound = results.filter(r => r.status === "not_found");
  const noData = results.filter(r => r.status === "no_data");
  const withPhoto = results.filter(r => r.hasPhoto);

  return NextResponse.json({
    total: slugs.length,
    live: live.length,
    notFound: notFound.length,
    noData: noData.length,
    withPhoto: withPhoto.length,
    notFoundSlugs: notFound.map(r => r.slug),
    noDataSlugs: noData.map(r => r.slug),
    missingPhotoSlugs: live.filter(r => !r.hasPhoto).map(r => r.slug),
    results,
  });
}
