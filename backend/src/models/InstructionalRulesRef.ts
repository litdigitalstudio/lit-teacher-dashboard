import { Property, Required } from "@tsed/schema";

export class InstructionalRulesRef {
  @Property()
  id?: string;

  @Required()
  @Property()
  cause_id: number;

  @Required()
  @Property()
  instructional_rule_id: number;

  @Required()
  @Property()
  primary_ufli_routine: string;

  @Required()
  @Property()
  instructional_action_input: string;

  @Required()
  @Property()
  observable_action_step: string;

  @Required()
  @Property()
  impact: string;

  @Property()
  action_reference?: string;

  @Property()
  bloom_link?: string;

  @Property()
  phoneme_source?: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
