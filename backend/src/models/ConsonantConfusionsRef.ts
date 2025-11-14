import { Property, Required } from "@tsed/schema";

export class ConsonantConfusionsRef {
  @Property()
  id?: string;

  @Required()
  @Property()
  target_consonant: string;

  @Required()
  @Property()
  error_consonant: string;

  @Required()
  @Property()
  top_consonant_confusion: string;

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
  feature_overlap?: string;

  @Property()
  notes?: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
