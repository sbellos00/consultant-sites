import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * On-demand revalidation endpoint for consultant pages.
 * 
 * Usage: GET /api/revalidate?slug=laurie-gagnon&secret=YOUR_SECRET
 * 
 * In Notion, create a URL/Button property with:
 * https://your-domain.com/api/revalidate?slug=<slug>&secret=<secret>
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const slug = searchParams.get("slug");
  const secret = searchParams.get("secret");

  // Validate secret
  const expectedSecret = process.env.REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET not configured" },
      { status: 500 }
    );
  }

  if (secret !== expectedSecret) {
    return NextResponse.json(
      { error: "Invalid secret" },
      { status: 401 }
    );
  }

  // Validate slug
  if (!slug) {
    return NextResponse.json(
      { error: "Missing slug parameter" },
      { status: 400 }
    );
  }

  try {
    // Revalidate the cache for this consultant
    // Next.js 16 requires a profile argument (expire: 0 = immediate)
    revalidateTag(`consultant:${slug}`, { expire: 0 });
    
    return NextResponse.json({
      revalidated: true,
      slug,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(`Failed to revalidate consultant ${slug}:`, error);
    return NextResponse.json(
      { error: "Failed to revalidate" },
      { status: 500 }
    );
  }
}
