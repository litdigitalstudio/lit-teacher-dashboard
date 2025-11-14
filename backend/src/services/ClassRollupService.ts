import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { ClassRollup } from "../models/ClassRollup.js";

@Service()
export class ClassRollupService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findPriorityRollupsByClassId(classId: string): Promise<ClassRollup[]> {
    const query = `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.is_priority = true 
      ORDER BY cr.priority_rank LIMIT 3
    `;
    const { rows } = await this.pool.query<ClassRollup>(query, [classId]);
    return rows.map(this.mapRowToClassRollup);
  }

  async findByClassIdAndErrorTypeId(classId: string, errorTypeId: string): Promise<ClassRollup> {
    const query = `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.error_type_id = $2 LIMIT 1
    `;
    const { rows } = await this.pool.query<ClassRollup>(query, [classId, errorTypeId]);
    return rows.map(this.mapRowToClassRollup)[0];
  }

  private mapRowToClassRollup(row: any): ClassRollup {
    return {
      ...row,
      representative_examples_json:
        typeof row.representative_examples_json === "string"
          ? JSON.parse(row.representative_examples_json)
          : row.representative_examples_json,
      timestamp: row.timestamp?.toISOString?.() || row.timestamp,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
