import { Controller } from "@tsed/di";
import { Inject } from "@tsed/di";
import { BodyParams, PathParams, QueryParams } from "@tsed/platform-params";
import { Delete, Get, OperationId, Post, Returns } from "@tsed/schema";

import { JwtAuth } from "../../decorators/AuthDecorator.js";
import { LlmCache, LlmCacheInsert, LlmCacheQuery } from "../../models/LlmCache.js";
import { LlmCacheService } from "../../services/LlmCacheService.js";

@Controller("/llm-cache")
@JwtAuth()
export class LlmCacheController {
  @Inject()
  private llmCacheService: LlmCacheService;

  /**
   * POST /llm-cache
   * Insert a new LLM cache entry
   */
  @Post("/")
  @OperationId("insertLlmCacheEntry")
  @(Returns(201, LlmCache).Description("Created LLM cache entry"))
  @(Returns(400, String).Description("Bad request"))
  @(Returns(500, String).Description("Internal server error"))
  async insertCacheEntry(@BodyParams() cacheData: LlmCacheInsert): Promise<LlmCache | { error: string }> {
    try {
      const cacheEntry = await this.llmCacheService.insert(cacheData);
      return cacheEntry;
    } catch (error: any) {
      return { error: error?.message || "Failed to insert cache entry" };
    }
  }

  /**
   * GET /llm-cache/search
   * Find a cache entry by prompt
   */
  @Get("/search")
  @OperationId("findLlmCacheByPrompt")
  @(Returns(200, LlmCache).Description("Found LLM cache entry"))
  @(Returns(404, String).Description("Cache entry not found"))
  @(Returns(400, String).Description("Bad request"))
  @(Returns(500, String).Description("Internal server error"))
  async findByPrompt(@QueryParams("prompt") prompt: string): Promise<LlmCache | { error: string }> {
    try {
      if (!prompt) {
        return { error: "Prompt parameter is required" };
      }

      const cacheEntry = await this.llmCacheService.findByPrompt({ prompt });

      if (!cacheEntry) {
        return { error: "Cache entry not found" };
      }

      return cacheEntry;
    } catch (error: any) {
      return { error: error?.message || "Failed to find cache entry" };
    }
  }

  /**
   * DELETE /llm-cache
   * Flush all cache entries
   */
  @Delete("/")
  @OperationId("flushLlmCache")
  @(Returns(200, Number).Description("Number of cache entries deleted"))
  @(Returns(500, String).Description("Internal server error"))
  async flush(): Promise<{ deletedCount: number } | { error: string }> {
    try {
      const deletedCount = await this.llmCacheService.flush();
      return { deletedCount };
    } catch (error: any) {
      return { error: error?.message || "Failed to flush cache entries" };
    }
  }
}
