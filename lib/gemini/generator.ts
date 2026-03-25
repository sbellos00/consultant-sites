import { GoogleGenAI } from "@google/genai";
import { promises as fs } from "fs";
import path from "path";
import type { LinkedInRecord } from "@/lib/notion/linkedin-types";
import type { GenerationResult, GenerationOutput } from "./types";

// =====================================
// GOOGLE GEN AI CLIENT (Vertex AI)
// =====================================

function getGenAIClient(): GoogleGenAI {
  const project = process.env.GCP_PROJECT;
  const location = process.env.GCP_LOCATION || "global";

  if (!project) {
    throw new Error("GCP_PROJECT environment variable is not set");
  }

  return new GoogleGenAI({
    vertexai: true,
    project,
    location,
  });
}

// =====================================
// CONTEXT LOADING
// =====================================

const CONTEXT_DIR = path.join(process.cwd(), "caldera-nitro-agent");

async function loadContextFile(filename: string): Promise<string> {
  const filePath = path.join(CONTEXT_DIR, filename);
  return fs.readFile(filePath, "utf-8");
}

async function loadAllContext(): Promise<string> {
  const [systemPrompt, jsonSchema, contentGuidelines, example] =
    await Promise.all([
      loadContextFile("systemprompt.md"),
      loadContextFile("json-schema.md"),
      loadContextFile("content-guidelines.md"),
      loadContextFile("example-alex-stettinski.md"),
    ]);

  return `
# SYSTEM INSTRUCTION
${systemPrompt}

# JSON SCHEMA
${jsonSchema}

# CONTENT GUIDELINES
${contentGuidelines}

# EXAMPLE OUTPUT
${example}
`.trim();
}

// =====================================
// INPUT FORMATTING
// =====================================

function formatLinkedInInput(record: LinkedInRecord): string {
  // Format the LinkedIn record as JSON for the model
  return JSON.stringify(
    {
      name: record.name,
      firstName: record.firstName,
      lastName: record.lastName,
      headline: record.headline,
      location: record.location,
      about: record.about,
      summary: record.summary,
      jobTitle: record.jobTitle,
      companyName: record.companyName,
      companyIndustry: record.companyIndustry,
      companyDescription: record.companyDescription,
      totalExperienceYears: record.totalExperienceYears,
      firstRoleYear: record.firstRoleYear,
      email: record.email,
      phone: record.phone,
      linkedinPublicUrl: record.linkedinPublicUrl,
      profilePicHighQuality: record.profilePicHighQuality,
      totalRecommendationsReceived: record.totalRecommendationsReceived,
      // Nested arrays
      experiences: record.experiences,
      educations: record.educations,
      recommendationsReceived: record.recommendationsReceived,
      skills: record.skills,
      publications: record.publications,
      certificates: record.certificates,
      languages: record.languages,
    },
    null,
    2
  );
}

// =====================================
// RESPONSE PARSING
// =====================================

function extractJsonFromResponse(response: string): string {
  // Try to find JSON in the response
  // The model might wrap it in markdown code blocks
  const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
  if (jsonMatch) {
    return jsonMatch[1].trim();
  }

  // Try to find raw JSON (starts with { and ends with })
  const jsonStart = response.indexOf("{");
  const jsonEnd = response.lastIndexOf("}");
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    return response.slice(jsonStart, jsonEnd + 1);
  }

  // Return as-is and hope for the best
  return response.trim();
}

function parseGenerationOutput(response: string): GenerationOutput {
  const jsonString = extractJsonFromResponse(response);
  const parsed = JSON.parse(jsonString);

  // Validate structure
  if (!parsed.site_config) {
    throw new Error("Response missing site_config");
  }
  if (!parsed.project_brief) {
    throw new Error("Response missing project_brief");
  }

  return parsed as GenerationOutput;
}

/**
 * Post-process the generated output to ensure photo URLs are populated
 * The AI sometimes leaves these empty even when source data exists
 */
function injectPhotoUrls(
  output: GenerationOutput,
  record: LinkedInRecord
): GenerationOutput {
  const photoUrl = record.profilePicHighQuality || record.profileImageUrl;

  if (photoUrl) {
    // Inject into hero.headshot if empty
    if (output.site_config.hero && !output.site_config.hero.headshot) {
      output.site_config.hero.headshot = photoUrl;
    }
    // Inject into bio.photo if empty
    if (output.site_config.bio && !output.site_config.bio.photo) {
      output.site_config.bio.photo = photoUrl;
    }
  }

  return output;
}

// =====================================
// MAIN GENERATION FUNCTION
// =====================================

export async function generateConsultantSite(
  record: LinkedInRecord
): Promise<GenerationResult> {
  try {
    // Load context
    const context = await loadAllContext();

    // Format input
    const input = formatLinkedInInput(record);

    // Initialize Google Gen AI client
    const client = getGenAIClient();
    const modelName = process.env.GEMINI_MODEL || "gemini-3-pro-preview";
    console.log(`[Gen AI] Using model: ${modelName}`);

    // Build the prompt
    const prompt = `
${context}

---

# INPUT: LinkedIn Profile Data

${input}

---

# YOUR TASK

Generate the complete JSON output following the schema above. Output ONLY valid JSON with two root keys: "site_config" and "project_brief".
`.trim();

    // Generate content using the new SDK
    const response = await client.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        temperature: 1.0,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;

    if (!text) {
      return {
        success: false,
        error: "No text in response",
        rawResponse: JSON.stringify(response),
      };
    }

    // Parse the output
    let output = parseGenerationOutput(text);

    // Post-process to ensure photos are populated
    output = injectPhotoUrls(output, record);

    return {
      success: true,
      output,
      rawResponse: text,
    };
  } catch (error) {
    console.error("[Gen AI] Generation error:", error);
    const message = error instanceof Error ? error.message : String(error);

    return {
      success: false,
      error: message,
    };
  }
}

// =====================================
// PROJECT BRIEF FORMATTING
// =====================================

export function formatProjectBriefAsText(
  brief: GenerationOutput["project_brief"]
): string {
  const lines: string[] = [];

  lines.push(`BUILD STATUS: ${brief.build_status}`);
  lines.push("");

  if (brief.critical_blockers.length > 0) {
    lines.push("CRITICAL BLOCKERS:");
    for (const blocker of brief.critical_blockers) {
      lines.push(`  • ${blocker}`);
    }
    lines.push("");
  }

  if (brief.client_meeting_agenda.length > 0) {
    lines.push("CLIENT MEETING AGENDA:");
    for (let i = 0; i < brief.client_meeting_agenda.length; i++) {
      const item = brief.client_meeting_agenda[i];
      lines.push(`  ${i + 1}. [${item.topic}]`);
      lines.push(`     Q: ${item.question}`);
      lines.push(`     Context: ${item.context}`);
      lines.push("");
    }
  }

  return lines.join("\n");
}
