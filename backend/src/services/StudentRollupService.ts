import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { StudentRollup } from "../models/StudentRollup.js";

@Service()
export class StudentRollupService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findStudentsByClassId(classId: string): Promise<StudentRollup[]> {
    const query = "SELECT * FROM lit.student_rollup WHERE class_id = $1 ORDER BY student_name";
    const { rows } = await this.pool.query<StudentRollup>(query, [classId]);
    return rows.map(this.mapRowToStudentRollup);
  }

  async findStudentsByClassIdAndErrorType(classId: string, errorTypeId: string): Promise<StudentRollup[]> {
    const query = "SELECT * FROM lit.student_rollup WHERE class_id = $1 AND top1_error_type_id = $2 ORDER BY top1_count desc";
    const { rows } = await this.pool.query<StudentRollup>(query, [classId, errorTypeId]);
    return rows.map(this.mapRowToStudentRollup);
  }

  private mapRowToStudentRollup(row: any): StudentRollup {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
