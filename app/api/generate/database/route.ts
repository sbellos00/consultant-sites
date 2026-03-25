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
import { getConsultantBySlug } from "@/lib/notion/client";
import type { LinkedInRecord } from "@/lib/notion/linkedin-types";

// Rate limiting config
const CONCURRENCY = 10;
const DELAY_BETWEEN_BATCHES_MS = 500;
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 5000; // Wait 5s before retry

interface ProcessResult {
  name: string;
  slug: string;
  success: boolean;
  error?: string;
  buildStatus?: string;
  verified?: boolean;
}

/**
 * Full database generation workflow:
 * 1. Fetch all records from database
 * 2. Generate site_config for each (parallel with rate limiting)
 * 3. Write generated_slug, site_config, project_brief
 * 4. Verify each page is accessible
 * 5. Return summary with failures
 *
 * POST /api/generate/database
 * Body: { databaseId, prefix, limit?, dryRun? }
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const { databaseId, prefix, limit = 100, dryRun = false } = await request.json();

  if (!databaseId || !prefix) {
    return NextResponse.json(
      { error: "databaseId and prefix required" },
      { status: 400 }
    );
  }

  console.log(`\n${"=".repeat(60)}`);
  console.log(`[Database] Starting full workflow for ${prefix}`);
  console.log(`[Database] Config: limit=${limit}, dryRun=${dryRun}`);
  console.log(`${"=".repeat(60)}\n`);

  // 1. Fetch all records
  console.log(`[Step 1/4] Fetching records...`);
  const records = await getAllLinkedInRecords(databaseId, limit);

  if (records.length === 0) {
    return NextResponse.json({
      success: true,
      message: "No records found",
      databaseId,
      prefix,
    });
  }

  console.log(`[Step 1/4] Found ${records.length} records\n`);

  if (dryRun) {
    return NextResponse.json({
      success: true,
      dryRun: true,
      databaseId,
      prefix,
      recordCount: records.length,
      records: records.map((r) => ({
        name: r.name,
        slug: `${prefix}-${nameToSlugPart(r.name)}`,
      })),
    });
  }

  // 2. Generate in parallel batches
  console.log(`[Step 2/4] Generating site configs...`);
  const results: ProcessResult[] = [];

  for (let i = 0; i < records.length; i += CONCURRENCY) {
    const batch = records.slice(i, i + CONCURRENCY);
    const batchNum = Math.floor(i / CONCURRENCY) + 1;
    const totalBatches = Math.ceil(records.length / CONCURRENCY);

    console.log(`  Batch ${batchNum}/${totalBatches} (${batch.length} records)`);

    const batchResults = await Promise.all(
      batch.map((record) => processRecord(record, prefix))
    );
    results.push(...batchResults);

    if (i + CONCURRENCY < records.length) {
      await sleep(DELAY_BETWEEN_BATCHES_MS);
    }
  }

  let generated = results.filter((r) => r.success);
  let failed = results.filter((r) => !r.success);
  console.log(`[Step 2/4] Generated: ${generated.length}, Failed: ${failed.length}`);

  // Retry rate-limited failures
  const rateLimited = failed.filter((r) => r.error?.includes("429") || r.error?.includes("RESOURCE_EXHAUSTED"));
  if (rateLimited.length > 0) {
    console.log(`[Step 2/4] Retrying ${rateLimited.length} rate-limited records...`);

    for (let retry = 1; retry <= MAX_RETRIES; retry++) {
      const toRetry = results.filter(
        (r) => !r.success && (r.error?.includes("429") || r.error?.includes("RESOURCE_EXHAUSTED"))
      );
      if (toRetry.length === 0) break;

      console.log(`  Retry ${retry}/${MAX_RETRIES}: waiting ${RETRY_DELAY_MS}ms...`);
      await sleep(RETRY_DELAY_MS);

      for (const failedResult of toRetry) {
        const record = records.find((r) => `${prefix}-${nameToSlugPart(r.name)}` === failedResult.slug);
        if (!record) continue;

        console.log(`  Retrying: ${record.name}`);
        const retryResult = await processRecord(record, prefix);

        // Update result in array
        const idx = results.findIndex((r) => r.slug === failedResult.slug);
        if (idx !== -1) results[idx] = retryResult;

        await sleep(1000); // Small delay between retries
      }
    }

    generated = results.filter((r) => r.success);
    failed = results.filter((r) => !r.success);
    console.log(`[Step 2/4] After retries - Generated: ${generated.length}, Failed: ${failed.length}`);
  }
  console.log();

  // 3. Revalidate cache for all generated slugs
  console.log(`[Step 3/4] Clearing cache...`);
  for (const result of generated) {
    try {
      revalidateTag(`consultant:${result.slug}`, { expire: 0 });
    } catch {
      // Ignore cache errors
    }
  }
  console.log(`[Step 3/4] Cache cleared for ${generated.length} consultants\n`);

  // 4. Verify each generated consultant is accessible
  console.log(`[Step 4/4] Verifying pages...`);
  let verifiedCount = 0;
  const notVerified: ProcessResult[] = [];

  for (const result of generated) {
    try {
      const consultant = await getConsultantBySlug(result.slug);
      if (consultant && consultant.homepageV1) {
        result.verified = true;
        verifiedCount++;
      } else {
        result.verified = false;
        notVerified.push(result);
      }
    } catch {
      result.verified = false;
      notVerified.push(result);
    }
  }
  console.log(`[Step 4/4] Verified: ${verifiedCount}, Not verified: ${notVerified.length}\n`);

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log(`${"=".repeat(60)}`);
  console.log(`[Database] Completed in ${duration}s`);
  console.log(`[Database] Total: ${records.length}, Success: ${generated.length}, Failed: ${failed.length}, Verified: ${verifiedCount}`);
  console.log(`${"=".repeat(60)}\n`);

  return NextResponse.json({
    success: true,
    databaseId,
    prefix,
    durationSeconds: parseFloat(duration),
    summary: {
      total: records.length,
      generated: generated.length,
      failed: failed.length,
      verified: verifiedCount,
      notVerified: notVerified.length,
    },
    failures: failed.map((r) => ({
      name: r.name,
      slug: r.slug,
      error: r.error,
    })),
    notVerified: notVerified.map((r) => ({
      name: r.name,
      slug: r.slug,
    })),
    allResults: results,
  });
}

async function processRecord(
  record: LinkedInRecord,
  prefix: string
): Promise<ProcessResult> {
  const slug = `${prefix}-${nameToSlugPart(record.name)}`;
  const pageId = record.id;

  try {
    await updateGenerationStatus(pageId, "processing");

    const result = await generateConsultantSite(record);

    if (!result.success) {
      await updateGenerationStatus(pageId, "error", result.error);
      return { name: record.name, slug, success: false, error: result.error };
    }

    const { site_config, project_brief } = result.output;

    // Inject photo
    const photoUrl = await getPhotoUrlFromPage(pageId);
    if (photoUrl) {
      if (site_config.hero) site_config.hero.headshot = photoUrl;
      if (site_config.bio) site_config.bio.photo = photoUrl;
    }

    // Write all fields
    const [configOk, briefOk, slugOk] = await Promise.all([
      writeSiteConfig(pageId, site_config),
      writeProjectBrief(pageId, formatProjectBriefAsText(project_brief)),
      writeGeneratedSlug(pageId, slug),
    ]);

    if (!configOk || !briefOk || !slugOk) {
      await updateGenerationStatus(pageId, "error", "Failed to write");
      return { name: record.name, slug, success: false, error: "Write failed" };
    }

    await updateGenerationStatus(pageId, "complete");

    return {
      name: record.name,
      slug,
      success: true,
      buildStatus: project_brief.build_status,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await updateGenerationStatus(pageId, "error", message);
    return { name: record.name, slug, success: false, error: message };
  }
}

function nameToSlugPart(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
