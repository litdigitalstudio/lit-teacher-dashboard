import { Property, Required } from "@tsed/schema";

export class StudentRollup {
  @Property()
  id?: string;

  @Required()
  @Property()
  class_id: string;

  @Required()
  @Property()
  student_id: string;

  @Property()
  student_color?: string;

  @Required()
  @Property()
  student_name: string;

  @Required()
  @Property()
  sessions_completed_count: number;

  @Required()
  @Property()
  attempts_total_count: number;

  @Required()
  @Property()
  words_attempted_count: number;

  @Required()
  @Property()
  phonemes_attempted_count: number;

  @Required()
  @Property()
  words_error_count: number;

  @Property()
  unique_phoneme_error_count?: number;

  @Required()
  @Property()
  phoneme_error_count: number;

  @Required()
  @Property()
  word_accuracy_count: number;

  @Required()
  @Property()
  phoneme_accuracy_count: number;

  @Property()
  initial_deletion_count?: number;

  @Property()
  final_deletion_count?: number;

  @Property()
  short_vowel_substitution_count?: number;

  @Property()
  consonant_substitution_count?: number;

  @Property()
  insertion_count?: number;

  @Property()
  top_deletion_pattern?: string;

  @Property()
  top_vowel_confusion?: string;

  @Property()
  top_consonant_confusion?: string;

  @Property()
  top1_count?: number;

  @Property()
  top2_count?: number;

  @Property()
  top3_count?: number;

  @Required()
  @Property()
  date_range_start: string;

  @Required()
  @Property()
  date_range_end: string;

  @Property()
  date_range?: number;

  @Required()
  @Property()
  performance_group: string;

  @Property()
  top1_error_type_id?: string;

  @Property()
  top2_error_type_id?: string;

  @Property()
  top3_error_type_id?: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
