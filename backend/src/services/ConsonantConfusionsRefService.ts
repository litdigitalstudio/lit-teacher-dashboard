import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { ConsonantConfusionsRef } from "../models/ConsonantConfusionsRef.js";

@Service()
export class ConsonantConfusionsRefService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findByTopConsonantConfusion(top_consonant_confusion: string): Promise<ConsonantConfusionsRef> {
    const query = "SELECT * FROM lit.consonant_confusions_ref WHERE top_consonant_confusion = $1";
    const { rows } = await this.pool.query<ConsonantConfusionsRef>(query, [top_consonant_confusion]);
    return rows.map(this.mapRowToConsonantConfusionsRef)[0];
  }

  private mapRowToConsonantConfusionsRef(row: any): ConsonantConfusionsRef {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
