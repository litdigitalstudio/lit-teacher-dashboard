import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { ErrorTypeRef } from "../models/ErrorTypeRef.js";

@Service()
export class ErrorTypeRefService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findByErrorTypeId(errorTypeId: string): Promise<ErrorTypeRef | null> {
    const query = "SELECT * FROM lit.error_type_ref WHERE error_type_id = $1";
    const { rows } = await this.pool.query<ErrorTypeRef>(query, [errorTypeId]);
    return rows[0] ? this.mapRowToErrorTypeRef(rows[0]) : null;
  }

  async findAll(): Promise<ErrorTypeRef[]> {
    const query = "SELECT * FROM lit.error_type_ref ORDER BY error_type_id";
    const { rows } = await this.pool.query<ErrorTypeRef>(query);
    return rows.map(this.mapRowToErrorTypeRef);
  }

  private mapRowToErrorTypeRef(row: any): ErrorTypeRef {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
