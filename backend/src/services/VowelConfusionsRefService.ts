import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { VowelConfusionsRef } from "../models/VowelConfusionsRef.js";

@Service()
export class VowelConfusionsRefService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  async findByTopVowelConfusion(top_vowel_confusion: string): Promise<VowelConfusionsRef> {
    const query = "SELECT * FROM lit.vowel_confusions_ref WHERE top_vowel_confusion = $1";
    const { rows } = await this.pool.query<VowelConfusionsRef>(query, [top_vowel_confusion]);
    return rows.map(this.mapRowToVowelConfusionsRef)[0];
  }

  private mapRowToVowelConfusionsRef(row: any): VowelConfusionsRef {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
