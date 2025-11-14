export interface ClassTeacher {
  id: string;
  name: string;
}

export interface ClassStudent {
  id: string;
  name: string;
}

export interface Insights {
  date: string;
  teacher: ClassTeacher;
  class: InsightsClass;
  summary: InsightsSummary;
  cards: InsightsCard[];
  teacher_friendly: string;
}

export interface InsightsClass {
  id: string;
  name: string;
}

export interface InsightsSummary {
  critical_skill_gaps: number;
  banner_text: string;
}

export interface InsightsCard {
  id: string;
  root_cause_key: string;
  root_cause_display: string;
  students: { student_id: string; student_name: string }[];
  action_display: string;
  reference_display: string;
  instructional_reference_org: string;
  follow_up_activity: string;
  prompt_text: string;
  order: number;
}
