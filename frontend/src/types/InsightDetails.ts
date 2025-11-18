export interface InsightDetailsLessonSummary {
  program: string;
  completion_pct: number;
  asr_confidence: number;
}

export interface InsightDetailsCardType {
  type: string;
  root_cause_display: string;
  reference_display: string;
  instructional_reference_org: string;
  follow_up_activity: string;
  prompt_text: string;
  action_display: string;
}

export interface InsightDetailsStudent {
  id: string;
  display_name: string;
  grade: number;
  lesson_summary: InsightDetailsLessonSummary;
  cards: InsightDetailsCardType[];
}

export interface InsightDetails {
  id: string;
  root_cause_display: string;
  action_display: string;
  group_size_display: string;
  students: InsightDetailsStudent[];
}
