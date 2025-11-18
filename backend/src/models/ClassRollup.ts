import { Property, Required } from "@tsed/schema";

export interface RepresentativeExample {
  target: string;
  response: string;
}

export class ClassRollup {
  @Property()
  id?: string;

  @Required()
  @Property()
  class_id: string;

  @Required()
  @Property()
  error_type_id: string;

  @Property()
  error_type_name?: string; // Comes from JOIN with error_type_ref

  @Required()
  @Property()
  avg_error_pct_class: number;

  @Required()
  @Property()
  students_affected_count: number;

  @Required()
  @Property()
  students_affected_pct: number;

  @Property()
  top1_confusion?: string;

  @Property()
  top2_confusion?: string;

  @Property()
  top3_confusion?: string;

  @Required()
  @Property()
  representative_examples_json: RepresentativeExample[];

  @Property()
  voicing?: string;

  @Property()
  place?: string;

  @Property()
  manner?: string;

  @Property()
  phoneme_hotspot?: string;

  @Required()
  @Property()
  repeat_count: number;

  @Required()
  @Property()
  priority_rank: number;

  @Required()
  @Property()
  is_priority: boolean;

  @Required()
  @Property()
  timestamp: string; // ISO date string

  @Required()
  @Property()
  performance_group: string;

  @Required()
  @Property()
  date_range: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
