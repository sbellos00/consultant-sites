import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// =====================================
// PROJECT BRIEF TYPES
// =====================================

export interface ClientMeetingAgendaItem {
  topic: string;
  question: string;
  context: string;
}

export interface ProjectBrief {
  build_status: "Ready for Launch" | "Needs Input" | "Blocked";
  critical_blockers: string[];
  client_meeting_agenda: ClientMeetingAgendaItem[];
}

// =====================================
// GENERATION OUTPUT
// =====================================

export interface GenerationOutput {
  site_config: ConsultantTemplateData;
  project_brief: ProjectBrief;
}

// =====================================
// GENERATION RESULT
// =====================================

export interface GenerationSuccess {
  success: true;
  output: GenerationOutput;
  rawResponse?: string;
}

export interface GenerationError {
  success: false;
  error: string;
  rawResponse?: string;
}

export type GenerationResult = GenerationSuccess | GenerationError;
