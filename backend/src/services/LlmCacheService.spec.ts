import { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LlmCache, LlmCacheInsert, LlmCacheQuery } from "../models/LlmCache";
import { LlmCacheService } from "./LlmCacheService";

// Mock the Pool from pg
vi.mock("pg", () => {
  return {
    Pool: vi.fn(() => ({
      query: vi.fn()
    }))
  };
});

describe("LlmCacheService", () => {
  let service: LlmCacheService;
  let pool: Pool;
  let poolQueryMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    poolQueryMock = vi.fn();
    pool = { query: poolQueryMock } as unknown as Pool;
    service = new LlmCacheService();
    Object.defineProperty(service, "pool", {
      get: () => pool
    });
  });

  describe("insert", () => {
    it("should insert a new LLM cache entry and return it", async () => {
      const cacheData: LlmCacheInsert = {
        prompt_raw: "What is the capital of France?",
        response_json: { answer: "Paris", confidence: 0.95 }
      };

      const mockRow = {
        id: "cache-123",
        prompt_raw: "What is the capital of France?",
        prompt_hash: "abc123",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.insert(cacheData);

      expect(result).toEqual({
        id: "cache-123",
        prompt_raw: "What is the capital of France?",
        prompt_hash: "abc123",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      });

      const crypto = require("crypto");
      const expectedHash = crypto.createHash("sha256").update(cacheData.prompt_raw).digest("hex");
      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      INSERT INTO lit.llm_cache 
      (prompt_hash, prompt_raw, response_json)
      VALUES ($1, $2, $3)
      RETURNING id, prompt_hash, prompt_raw, response_json, expires_at, created_at, updated_at
    `,
        [expectedHash, "What is the capital of France?", JSON.stringify({ answer: "Paris", confidence: 0.95 })]
      );
    });

    it("should handle complex response_json objects", async () => {
      const cacheData: LlmCacheInsert = {
        prompt_raw: "Generate a lesson plan",
        response_json: {
          title: "Math Lesson",
          objectives: ["Learn addition", "Practice problems"],
          duration: 60,
          materials: ["whiteboard", "worksheets"]
        }
      };

      const mockRow = {
        id: "cache-456",
        prompt_raw: "Generate a lesson plan",
        prompt_hash: "def456",
        response_json: {
          title: "Math Lesson",
          objectives: ["Learn addition", "Practice problems"],
          duration: 60,
          materials: ["whiteboard", "worksheets"]
        },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.insert(cacheData);

      expect(result.response_json).toEqual({
        title: "Math Lesson",
        objectives: ["Learn addition", "Practice problems"],
        duration: 60,
        materials: ["whiteboard", "worksheets"]
      });

      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO lit.llm_cache"), [
        expect.any(String), // generated prompt hash
        "Generate a lesson plan",
        JSON.stringify({
          title: "Math Lesson",
          objectives: ["Learn addition", "Practice problems"],
          duration: 60,
          materials: ["whiteboard", "worksheets"]
        })
      ]);
    });

    it("should handle database errors", async () => {
      const cacheData: LlmCacheInsert = {
        prompt_raw: "Test prompt",
        response_json: { test: "data" }
      };

      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.insert(cacheData)).rejects.toThrow("Database connection failed");
    });
  });

  describe("findByPrompt", () => {
    it("should return a cache entry by prompt hash when found and not expired", async () => {
      const query: LlmCacheQuery = {
        prompt_raw: "What is the capital of France?"
      };

      const mockRow = {
        id: "cache-123",
        prompt_raw: "What is the capital of France?",
        prompt_hash: "a1b2c3d4e5f6789012345678901234567890123456789012345678901234567890",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.findByPrompt(query);

      expect(result).toEqual({
        id: "cache-123",
        prompt_raw: "What is the capital of France?",
        prompt_hash: "a1b2c3d4e5f6789012345678901234567890123456789012345678901234567890",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      });

      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      SELECT id, prompt_hash, prompt_raw, response_json, expires_at, created_at, updated_at
      FROM lit.llm_cache
      WHERE prompt_hash = $1 AND expires_at > NOW()
    `,
        [expect.any(String)] // The hash will be calculated by the service
      );
    });

    it("should return null when no cache entry is found", async () => {
      const query: LlmCacheQuery = {
        prompt_raw: "Non-existent prompt"
      };

      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findByPrompt(query);

      expect(result).toBeNull();
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("WHERE prompt_hash = $1 AND expires_at > NOW()"), [
        expect.any(String) // The hash will be calculated by the service
      ]);
    });

    it("should return null when cache entry is expired (handled by SQL)", async () => {
      const query: LlmCacheQuery = {
        prompt_raw: "Expired prompt"
      };

      // The SQL query filters out expired entries, so we simulate no rows returned
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findByPrompt(query);

      expect(result).toBeNull();
    });

    it("should handle database errors", async () => {
      const query: LlmCacheQuery = {
        prompt_raw: "Test prompt"
      };

      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.findByPrompt(query)).rejects.toThrow("Database connection failed");
    });

    it("should handle prompts with special characters", async () => {
      const query: LlmCacheQuery = {
        prompt_raw: "What's the meaning of 'life' & \"universe\"?"
      };

      const mockRow = {
        id: "cache-special",
        prompt_raw: "What's the meaning of 'life' & \"universe\"?",
        prompt_hash: "special123hash",
        response_json: { answer: "42" },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.findByPrompt(query);

      expect(result?.prompt_raw).toBe("What's the meaning of 'life' & \"universe\"?");
      expect(poolQueryMock).toHaveBeenCalledWith(expect.any(String), [expect.any(String)]);
    });
  });

  describe("flush", () => {
    it("should delete all cache entries and return the count", async () => {
      poolQueryMock.mockResolvedValue({ rowCount: 5 });

      const result = await service.flush();

      expect(result).toBe(5);
      expect(poolQueryMock).toHaveBeenCalledWith(`
      DELETE FROM lit.llm_cache
    `);
    });

    it("should return 0 when no entries are deleted", async () => {
      poolQueryMock.mockResolvedValue({ rowCount: 0 });

      const result = await service.flush();

      expect(result).toBe(0);
    });

    it("should handle null rowCount", async () => {
      poolQueryMock.mockResolvedValue({ rowCount: null });

      const result = await service.flush();

      expect(result).toBe(0);
    });

    it("should handle undefined rowCount", async () => {
      poolQueryMock.mockResolvedValue({ rowCount: undefined });

      const result = await service.flush();

      expect(result).toBe(0);
    });

    it("should handle database errors", async () => {
      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.flush()).rejects.toThrow("Database connection failed");
    });
  });

  describe("prompt hash generation", () => {
    it("should generate a SHA256 hash for the prompt and use it in queries", async () => {
      const crypto = require("crypto");
      const expectedHash = crypto.createHash("sha256").update("Test prompt for hashing").digest("hex");

      const query: LlmCacheQuery = {
        prompt_raw: "Test prompt for hashing"
      };

      poolQueryMock.mockResolvedValue({ rows: [] });

      await service.findByPrompt(query);

      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("WHERE prompt_hash = $1"), [expectedHash]);
    });

    it("should generate consistent hashes for the same prompt", async () => {
      const crypto = require("crypto");
      const prompt = "Consistency test prompt";
      const expectedHash = crypto.createHash("sha256").update(prompt).digest("hex");

      const cacheData: LlmCacheInsert = {
        prompt_raw: prompt,
        response_json: { test: "data" }
      };

      const mockRow = {
        id: "cache-consistency",
        prompt_raw: prompt,
        prompt_hash: expectedHash,
        response_json: { test: "data" },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      await service.insert(cacheData);

      // Verify that the same prompt generates the same hash when querying
      const query: LlmCacheQuery = { prompt_raw: prompt };
      await service.findByPrompt(query);

      // Both calls should use the same hash
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO lit.llm_cache"), expect.any(Array));
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("WHERE prompt_hash = $1"), [expectedHash]);
    });
  });

  describe("edge cases and error handling", () => {
    it("should handle empty response_json object", async () => {
      const cacheData: LlmCacheInsert = {
        prompt_raw: "Empty response test",
        response_json: {}
      };

      const mockRow = {
        id: "cache-empty",
        prompt_raw: "Empty response test",
        prompt_hash: "empty123hash",
        response_json: {},
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.insert(cacheData);

      expect(result.response_json).toEqual({});
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO lit.llm_cache"), [
        expect.any(String),
        "Empty response test",
        JSON.stringify({})
      ]);
    });

    it("should handle very long prompts", async () => {
      const longPrompt = "a".repeat(1000);
      const cacheData: LlmCacheInsert = {
        prompt_raw: longPrompt,
        response_json: { result: "success" }
      };

      const mockRow = {
        id: "cache-long",
        prompt_raw: longPrompt,
        prompt_hash: "long123hash",
        response_json: { result: "success" },
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.insert(cacheData);

      expect(result.prompt_raw).toBe(longPrompt);
      expect(result.prompt_raw.length).toBe(1000);
    });

    it("should handle nested objects in response_json", async () => {
      const cacheData: LlmCacheInsert = {
        prompt_raw: "Complex nested data",
        response_json: {
          level1: {
            level2: {
              level3: {
                data: "deeply nested",
                array: [1, 2, { nested: "array item" }]
              }
            }
          }
        }
      };

      const mockRow = {
        id: "cache-nested",
        prompt_raw: "Complex nested data",
        prompt_hash: "nested123hash",
        response_json: cacheData.response_json,
        expires_at: "2025-10-22T12:00:00Z",
        created_at: "2025-10-21T12:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      poolQueryMock.mockResolvedValue({ rows: [mockRow] });

      const result = await service.insert(cacheData);

      expect(result.response_json).toEqual(cacheData.response_json);
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO lit.llm_cache"), [
        expect.any(String),
        "Complex nested data",
        JSON.stringify(cacheData.response_json)
      ]);
    });
  });
});
