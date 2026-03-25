import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import {
  getAllLinkedInRecords,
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
import type { LinkedInRecord } from "@/lib/notion/linkedin-types";

// Rate limiting: Google Vertex AI allows ~60 RPM, we'll do 10 concurrent with minimal delays
const CONCURRENCY = 10;
const DELAY_BETWEEN_BATCHES_MS = 500; // 0.5 second pause between batches

interface BatchResult {
  pageId: string;
  name: string;
  slug?: string;
  success: boolean;
  error?: string;
  buildStatus?: string;
}

/**
 * Sleep helper
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Process a single record
 */
async function processRecord(
  record: LinkedInRecord,
  prefix: string
): Promise<BatchResult> {
  const pageId = record.id;
  const slug = `${prefix}-${nameToSlugPart(record.name)}`;
  console.log(`[Batch] Processing: ${record.name} → ${slug}`);

  try {
    // Mark as processing
    await updateGenerationStatus(pageId, "processing");

    // Generate with Vertex AI
    const result = await generateConsultantSite(record);

    if (!result.success) {
      await updateGenerationStatus(pageId, "error", result.error);
      return {
        pageId,
        name: record.name,
        slug,
        success: false,
        error: result.error,
      };
    }

    // Inject photo URL
    const { site_config, project_brief } = result.output;
    const photoUrl = await getPhotoUrlFromPage(pageId);
    if (photoUrl) {
      if (site_config.hero) site_config.hero.headshot = photoUrl;
      if (site_config.bio) site_config.bio.photo = photoUrl;
    }

    // Write results back (including generated_slug for lookup)
    const [siteConfigWritten, briefWritten, slugWritten] = await Promise.all([
      writeSiteConfig(pageId, site_config),
      writeProjectBrief(pageId, formatProjectBriefAsText(project_brief)),
      writeGeneratedSlug(pageId, slug),
    ]);

    if (!siteConfigWritten || !briefWritten || !slugWritten) {
      await updateGenerationStatus(pageId, "error", "Failed to write results");
      return {
        pageId,
        name: record.name,
        slug,
        success: false,
        error: "Failed to write results to Notion",
      };
    }

    // Mark complete (this also sets Published=true)
    await updateGenerationStatus(pageId, "complete");

    // Revalidate cache for this consultant
    try {
      revalidateTag(`consultant:${slug}`, { expire: 0 });
    } catch {
      // Cache revalidation may fail in some contexts, that's ok
    }

    console.log(`[Batch] Completed: ${record.name} (${slug})`);
    return {
      pageId,
      name: record.name,
      slug,
      success: true,
      buildStatus: project_brief.build_status,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await updateGenerationStatus(pageId, "error", message);
    console.error(`[Batch] Failed: ${record.name} - ${message}`);
    return {
      pageId,
      name: record.name,
      slug,
      success: false,
      error: message,
    };
  }
}

/**
 * Convert name to slug format (kebab-case)
 * Uses Unicode normalization to handle accents (e.g., "Théogène" → "theogene")
 */
function nameToSlugPart(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Batch generate site configs for all records in a database
 *
 * POST /api/generate/batch
 * Body:
 *   - databaseId (required): Notion database ID
 *   - prefix (required): Slug prefix for this database (e.g., "o1" for Open_1)
 *   - limit (optional): Max records to process (default: 100)
 *   - dryRun (optional): If true, just fetch records without generating
 *   - concurrency (optional): Number of parallel requests (default: 5)
 *
 * Example:
 * curl -X POST http://localhost:3000/api/generate/batch \
 *   -H "Content-Type: application/json" \
 *   -d '{"databaseId": "2c9e76809dce808a9535c9c73d0476b8", "prefix": "o1"}'
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      databaseId,
      prefix,
      limit = 100,
      dryRun = false,
      concurrency = CONCURRENCY,
    } = body;

    if (!databaseId) {
      return NextResponse.json(
        { error: "databaseId is required in request body" },
        { status: 400 }
      );
    }

    if (!prefix) {
      return NextResponse.json(
        { error: "prefix is required (e.g., 'o1' for Open_1)" },
        { status: 400 }
      );
    }

    console.log(`[Batch] Starting batch generation for database: ${databaseId}`);
    console.log(`[Batch] Config: limit=${limit}, concurrency=${concurrency}, dryRun=${dryRun}`);

    // 1. Fetch all records from the database
    const records = await getAllLinkedInRecords(databaseId, limit);

    if (records.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No records found in database",
        databaseId,
        processed: 0,
        results: [],
      });
    }

    console.log(`[Batch] Found ${records.length} records to process`);

    // If dry run, just return the records without generating
    if (dryRun) {
      return NextResponse.json({
        success: true,
        dryRun: true,
        databaseId,
        recordCount: records.length,
        records: records.map((r) => ({
          id: r.id,
          name: r.name,
          headline: r.headline,
          email: r.email,
        })),
      });
    }

    // 2. Process records in parallel batches with rate limiting
    const results: BatchResult[] = [];
    const startTime = Date.now();

    for (let i = 0; i < records.length; i += concurrency) {
      const batch = records.slice(i, i + concurrency);
      const batchNum = Math.floor(i / concurrency) + 1;
      const totalBatches = Math.ceil(records.length / concurrency);

      console.log(`[Batch] Processing batch ${batchNum}/${totalBatches} (${batch.length} records)`);

      // Process batch in parallel
      const batchResults = await Promise.all(
        batch.map((record) => processRecord(record, prefix))
      );
      results.push(...batchResults);

      // Rate limit: pause between batches (except for last batch)
      if (i + concurrency < records.length) {
        console.log(`[Batch] Rate limiting: waiting ${DELAY_BETWEEN_BATCHES_MS}ms...`);
        await sleep(DELAY_BETWEEN_BATCHES_MS);
      }
    }

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(1);
    const successCount = results.filter((r) => r.success).length;
    const failCount = results.filter((r) => !r.success).length;

    console.log(`[Batch] Completed in ${duration}s. Success: ${successCount}, Failed: ${failCount}`);

    return NextResponse.json({
      success: true,
      databaseId,
      processed: results.length,
      successCount,
      failCount,
      durationSeconds: parseFloat(duration),
      results,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[Batch] Error:`, error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
