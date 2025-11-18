import { Inject, Service } from "@tsed/di";
import { createHash } from "crypto";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { LlmCache, LlmCacheInsert, LlmCacheQuery } from "../models/LlmCache.js";

@Service()
export class LlmCacheService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  private generatePromptHash(prompt: string): string {
    return createHash("sha256").update(prompt).digest("hex");
  }

  /**
   * Insert a new LLM cache entry
   */
  async insert(cacheData: LlmCacheInsert): Promise<LlmCache> {
    const promptHash = this.generatePromptHash(cacheData.prompt_raw);
    const query = `
      INSERT INTO lit.llm_cache 
      (prompt_hash, prompt_raw, response_json)
      VALUES ($1, $2, $3)
      RETURNING id, prompt_hash, prompt_raw, response_json, expires_at, created_at, updated_at
    `;

    const values = [promptHash, cacheData.prompt_raw, JSON.stringify(cacheData.response_json)];

    const { rows } = await this.pool.query(query, values);
    const row = rows[0];

    return {
      id: row.id,
      prompt_hash: row.prompt_hash,
      prompt_raw: row.prompt_raw,
      response_json: row.response_json,
      expires_at: new Date(row.expires_at),
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at)
    };
  }

  /**
   * Find a cache entry by prompt
   */
  async findByPrompt(query: LlmCacheQuery): Promise<LlmCache | null> {
    const promptHash = this.generatePromptHash(query.prompt_raw);
    const result = await this.pool.query(
      `
      SELECT id, prompt_hash, prompt_raw, response_json, expires_at, created_at, updated_at
      FROM lit.llm_cache
      WHERE prompt_hash = $1 AND expires_at > NOW()
    `,
      [promptHash]
    );

    const row = result.rows[0];
    if (!row) return null;

    return {
      id: row.id,
      prompt_hash: row.prompt_hash,
      prompt_raw: row.prompt_raw,
      response_json: row.response_json,
      expires_at: new Date(row.expires_at),
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at)
    };
  }

  /**
   * Flush all cache entries
   */
  async flush(): Promise<number> {
    const query = `
      DELETE FROM lit.llm_cache
    `;

    const { rowCount } = await this.pool.query(query);
    return rowCount || 0;
  }
}
