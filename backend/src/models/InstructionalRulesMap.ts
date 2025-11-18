import { Property, Required } from "@tsed/schema";

export class InstructionalRulesMap {
  @Property()
  id?: string;

  @Required()
  @Property()
  error_type: string;

  @Required()
  @Property()
  skill_domain: string;

  @Required()
  @Property()
  target_skill: string;

  @Required()
  @Property()
  primary_ufli_routine: string;

  @Required()
  @Property()
  instructional_action_input: string;

  @Required()
  @Property()
  selector_logic: string;

  @Required()
  @Property()
  phoneme_source: string;

  @Required()
  @Property()
  position_constraint: string;

  @Required()
  @Property()
  min_pairs: boolean;

  @Required()
  @Property()
  max_words: number;

  @Required()
  @Property()
  ufli_reference: string;

  @Required()
  @Property()
  notes_for_llm: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
