import { Property, Required } from "@tsed/schema";

export class VowelConfusionsRef {
  @Property()
  id?: string;

  @Required()
  @Property()
  target_vowel: string;

  @Required()
  @Property()
  error_vowel: string;

  @Required()
  @Property()
  top_vowel_confusion: string;

  @Required()
  @Property()
  example_min_pair: string;

  @Property()
  top1_cause_id?: number;

  @Property()
  top2_cause_id?: number;

  @Property()
  top3_cause_id?: number;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
