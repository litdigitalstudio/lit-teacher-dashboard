import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { RulesMap } from "../models/RulesMap.js";

@Service()
export class RulesMapService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async listAllRules(): Promise<RulesMap[]> {
    const query = "SELECT * FROM lit.rules_map";
    const { rows } = await this.pool.query<RulesMap>(query);
    return rows;
  }

  async findRuleById(rulemap_id: string): Promise<RulesMap | null> {
    const query = "SELECT * FROM lit.rules_map WHERE rulemap_id = $1";
    const { rows } = await this.pool.query<RulesMap>(query, [rulemap_id]);
    return rows[0] || null;
  }

  async createRule(rule: Partial<RulesMap>): Promise<RulesMap> {
    const query = `INSERT INTO lit.rules_map (
      rulemap_id, derived_error_pattern, block, instructional_action, prompt_text,
      instructional_reference_org, instructional_reference, grouping_recommendation,
      follow_up_activity, priority, cooldown_time, cooldown_unit
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12
    ) RETURNING *`;
    const values = [
      rule.rulemap_id,
      rule.derived_error_pattern,
      rule.block,
      rule.instructional_action,
      rule.prompt_text,
      rule.instructional_reference_org,
      rule.instructional_reference,
      rule.grouping_recommendation,
      rule.follow_up_activity,
      rule.priority,
      rule.cooldown_time,
      rule.cooldown_unit
    ];
    const { rows } = await this.pool.query<RulesMap>(query, values);
    return rows[0];
  }
}
