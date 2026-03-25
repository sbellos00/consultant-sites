import { NextRequest, NextResponse } from "next/server";
import {
  getLinkedInRecordById,
  updateGenerationStatus,
  writeSiteConfig,
  writeProjectBrief,
} from "@/lib/notion/linkedin-client";
import {
  generateConsultantSite,
  formatProjectBriefAsText,
} from "@/lib/gemini/generator";

/**
 * Generate site config for a LinkedIn record
 *
 * POST /api/generate/[pageId]
 * Query params:
 *   - databaseId (optional): Notion database ID for batch context
 *
 * Example: POST /api/generate/abc123?databaseId=def456
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ pageId: string }> }
) {
  const { pageId } = await params;

  // Optional database ID for context (not needed for single page fetch)
  const databaseId = request.nextUrl.searchParams.get("databaseId");

  if (!pageId) {
    return NextResponse.json({ error: "pageId is required" }, { status: 400 });
  }

  console.log(`[Generate] Starting generation for page: ${pageId}${databaseId ? ` (db: ${databaseId})` : ""}`);

  try {
    // 1. Mark as processing
    await updateGenerationStatus(pageId, "processing");

    // 2. Fetch LinkedIn data
    const record = await getLinkedInRecordById(pageId);
    if (!record) {
      await updateGenerationStatus(pageId, "error", "Record not found");
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    // 3. Generate with Vertex AI
    const result = await generateConsultantSite(record);

    if (!result.success) {
      await updateGenerationStatus(pageId, "error", result.error);
      return NextResponse.json(
        { error: result.error, rawResponse: result.rawResponse },
        { status: 500 }
      );
    }

    // 4. Write results back to Notion
    const { site_config, project_brief } = result.output;

    const [siteConfigWritten, briefWritten] = await Promise.all([
      writeSiteConfig(pageId, site_config),
      writeProjectBrief(pageId, formatProjectBriefAsText(project_brief)),
    ]);

    if (!siteConfigWritten || !briefWritten) {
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

    // 5. Mark as complete
    await updateGenerationStatus(pageId, "complete");

    return NextResponse.json({
      success: true,
      pageId,
      consultantName: record.name,
      buildStatus: project_brief.build_status,
      blockers: project_brief.critical_blockers,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await updateGenerationStatus(pageId, "error", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
