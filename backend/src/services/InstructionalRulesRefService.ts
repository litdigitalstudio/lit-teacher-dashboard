import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { InstructionalRulesRef } from "../models/InstructionalRulesRef.js";

@Service()
export class InstructionalRulesRefService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findAll(): Promise<InstructionalRulesRef[]> {
    const query = "SELECT * FROM lit.instructional_rules_ref ORDER BY cause_id, instructional_rule_id";
    const { rows } = await this.pool.query<InstructionalRulesRef>(query);
    return rows.map(this.mapRowToInstructionalRulesRef);
  }

  async findByCauseId(causeId: number): Promise<InstructionalRulesRef[]> {
    const query = "SELECT * FROM lit.instructional_rules_ref WHERE cause_id = $1 ORDER BY instructional_rule_id";
    const { rows } = await this.pool.query<InstructionalRulesRef>(query, [causeId]);
    return rows.map(this.mapRowToInstructionalRulesRef);
  }

  async findByInstructionalRuleId(instructionalRuleId: number): Promise<InstructionalRulesRef[]> {
    const query = "SELECT * FROM lit.instructional_rules_ref WHERE instructional_rule_id = $1 ORDER BY cause_id";
    const { rows } = await this.pool.query<InstructionalRulesRef>(query, [instructionalRuleId]);
    return rows.map(this.mapRowToInstructionalRulesRef);
  }

  private mapRowToInstructionalRulesRef(row: any): InstructionalRulesRef {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
