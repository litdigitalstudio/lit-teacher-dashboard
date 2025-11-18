import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { InstructionalRulesMap } from "../models/InstructionalRulesMap.js";

@Service()
export class InstructionalRulesMapService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findByErrorTypeId(errorTypeId: string): Promise<InstructionalRulesMap | null> {
    const query = "SELECT * FROM lit.instructional_rules_map WHERE error_type = $1 LIMIT 1";
    const { rows } = await this.pool.query<InstructionalRulesMap>(query, [errorTypeId]);
    return rows[0] ? this.mapRowToInstructionalRulesMap(rows[0]) : null;
  }

  async findAll(): Promise<InstructionalRulesMap[]> {
    const query = "SELECT * FROM lit.instructional_rules_map ORDER BY error_type";
    const { rows } = await this.pool.query<InstructionalRulesMap>(query);
    return rows.map(this.mapRowToInstructionalRulesMap);
  }

  async findBySkillDomain(skillDomain: string): Promise<InstructionalRulesMap[]> {
    const query = "SELECT * FROM lit.instructional_rules_map WHERE skill_domain = $1 ORDER BY error_type";
    const { rows } = await this.pool.query<InstructionalRulesMap>(query, [skillDomain]);
    return rows.map(this.mapRowToInstructionalRulesMap);
  }

  async findById(id: string): Promise<InstructionalRulesMap | null> {
    const query = "SELECT * FROM lit.instructional_rules_map WHERE id = $1";
    const { rows } = await this.pool.query<InstructionalRulesMap>(query, [id]);
    return rows[0] ? this.mapRowToInstructionalRulesMap(rows[0]) : null;
  }

  private mapRowToInstructionalRulesMap(row: any): InstructionalRulesMap {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
