import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { ErrorTypeCauseRef } from "../models/ErrorTypeCauseRef.js";

@Service()
export class ErrorTypeCauseRefService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findAllByErrorTypeId(errorTypeId: string): Promise<ErrorTypeCauseRef[]> {
    const query = "SELECT * FROM lit.error_type_cause_ref WHERE error_type_id = $1 ORDER BY weight ASC";
    const { rows } = await this.pool.query<ErrorTypeCauseRef>(query, [errorTypeId]);
    return rows.map(this.mapRowToErrorTypeCauseRef);
  }

  async findByErrorTypeIdAndCauseId(errorTypeId: string, causeId: number): Promise<ErrorTypeCauseRef | null> {
    const query = "SELECT * FROM lit.error_type_cause_ref WHERE error_type_id = $1 AND cause_id = $2";
    const { rows } = await this.pool.query<ErrorTypeCauseRef>(query, [errorTypeId, causeId]);
    return rows.map(this.mapRowToErrorTypeCauseRef)[0] || null;
  }

  async findLowestByErrorTypeId(errorTypeId: string): Promise<ErrorTypeCauseRef | null> {
    const query = `
      SELECT * FROM lit.error_type_cause_ref
      WHERE error_type_id = $1
      ORDER BY cause_id ASC
      LIMIT 1
    `;
    const { rows } = await this.pool.query<ErrorTypeCauseRef>(query, [errorTypeId]);
    return rows.map(this.mapRowToErrorTypeCauseRef)[0] || null;
  }

  private mapRowToErrorTypeCauseRef(row: any): ErrorTypeCauseRef {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
