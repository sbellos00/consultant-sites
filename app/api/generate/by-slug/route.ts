import { NextRequest, NextResponse } from "next/server";
import {
  getLinkedInRecordBySlug,
  getPhotoUrlFromPage,
  updateGenerationStatus,
  writeSiteConfig,
  writeProjectBrief,
  writeGeneratedSlug,
} from "@/lib/notion/linkedin-client";
import {
  generateConsultantSite,
  formatProjectBriefAsText,
} from "@/lib/gemini/generator";

/**
 * Generate site config for a LinkedIn record by slug
 *
 * POST /api/generate/by-slug?slug=o1-ateya-qureshi
 */
export async function POST(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  console.log(`[Generate] Starting generation for slug: ${slug}`);

  try {
    // 1. Find the LinkedIn record by slug
    const record = await getLinkedInRecordBySlug(slug);
    if (!record) {
      return NextResponse.json(
        { error: `Record not found for slug: ${slug}` },
        { status: 404 }
      );
    }

    const pageId = record.id;
    console.log(`[Generate] Found record: ${record.name} (${pageId})`);

    // 2. Mark as processing
    await updateGenerationStatus(pageId, "processing");

    // 3. Generate with Vertex AI
    const result = await generateConsultantSite(record);

    if (!result.success) {
      await updateGenerationStatus(pageId, "error", result.error);
      return NextResponse.json(
        { error: result.error, rawResponse: result.rawResponse },
        { status: 500 }
      );
    }

    // 4. Inject photo URL directly from Notion (always override - LinkedIn URL is authoritative)
    const { site_config, project_brief } = result.output;

    const photoUrl = await getPhotoUrlFromPage(pageId);
    if (photoUrl) {
      console.log(`[Generate] Injecting photo URL: ${photoUrl.slice(0, 60)}...`);
      if (site_config.hero) {
        site_config.hero.headshot = photoUrl;
      }
      if (site_config.bio) {
        site_config.bio.photo = photoUrl;
      }
    } else {
      console.log(`[Generate] No photo URL found for page ${pageId}`);
    }

    // 5. Write results back to Notion (including generated_slug for lookup)
    const [siteConfigWritten, briefWritten, slugWritten] = await Promise.all([
      writeSiteConfig(pageId, site_config),
      writeProjectBrief(pageId, formatProjectBriefAsText(project_brief)),
      writeGeneratedSlug(pageId, slug),
    ]);

    if (!siteConfigWritten || !briefWritten || !slugWritten) {
      await updateGenerationStatus(
        pageId,
        "error",
        "Failed to write results to Notion"
      );
      return NextResponse.json(
        { error: "Failed to write results to Notion" },
        { status: 500 }
      );
    }

    // 6. Mark as complete
    await updateGenerationStatus(pageId, "complete");

    return NextResponse.json({
      success: true,
      slug,
      pageId,
      consultantName: record.name,
      buildStatus: project_brief.build_status,
      blockers: project_brief.critical_blockers,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[Generate] Error for ${slug}:`, message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
