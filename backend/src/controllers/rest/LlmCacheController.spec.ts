import { PlatformTest } from "@tsed/platform-http/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LlmCache, LlmCacheInsert } from "../../models/LlmCache.js";
import { LlmCacheService } from "../../services/LlmCacheService.js";
import { LlmCacheController } from "./LlmCacheController.js";

describe("LlmCacheController", () => {
  let controller: LlmCacheController;
  let llmCacheService: LlmCacheService;

  beforeEach(async () => {
    await PlatformTest.create({
      imports: [
        {
          token: LlmCacheService,
          use: {
            insert: vi.fn(),
            findByPrompt: vi.fn(),
            flush: vi.fn()
          }
        }
      ]
    });

    controller = PlatformTest.get<LlmCacheController>(LlmCacheController);
    llmCacheService = PlatformTest.get<LlmCacheService>(LlmCacheService);
  });

  afterEach(PlatformTest.reset);

  describe("instantiation", () => {
    it("should instantiate the controller", () => {
      expect(controller).toBeInstanceOf(LlmCacheController);
    });

    it("should have the required methods", () => {
      expect(typeof controller.insertCacheEntry).toBe("function");
      expect(typeof controller.findByPrompt).toBe("function");
      expect(typeof controller.flush).toBe("function");
    });

    it("should inject the LlmCacheService", () => {
      expect(llmCacheService).toBeDefined();
    });
  });

  describe("insertCacheEntry", () => {
    it("should successfully insert a cache entry", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "What is the capital of France?",
        response_json: { answer: "Paris", confidence: 0.95 }
      };

      const expectedCacheEntry: LlmCache = {
        id: "cache-123",
        prompt: "What is the capital of France?",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.insert).mockResolvedValue(expectedCacheEntry);

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.insert).toHaveBeenCalledWith(cacheData);
      expect(llmCacheService.insert).toHaveBeenCalledTimes(1);
    });

    it("should handle complex response_json objects", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Generate a lesson plan",
        response_json: {
          title: "Math Lesson",
          objectives: ["Learn addition", "Practice problems"],
          duration: 60,
          materials: ["whiteboard", "worksheets"],
          metadata: {
            difficulty: "beginner",
            subject: "mathematics"
          }
        }
      };

      const expectedCacheEntry: LlmCache = {
        id: "cache-456",
        prompt: "Generate a lesson plan",
        response_json: cacheData.response_json,
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.insert).mockResolvedValue(expectedCacheEntry);

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.insert).toHaveBeenCalledWith(cacheData);
    });

    it("should return error when service throws an exception", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Test prompt",
        response_json: { test: "data" }
      };

      const errorMessage = "Database connection failed";
      vi.mocked(llmCacheService.insert).mockRejectedValue(new Error(errorMessage));

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual({ error: errorMessage });
      expect(llmCacheService.insert).toHaveBeenCalledWith(cacheData);
    });

    it("should return generic error message when service throws without message", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Test prompt",
        response_json: { test: "data" }
      };

      vi.mocked(llmCacheService.insert).mockRejectedValue(new Error());

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual({ error: "Failed to insert cache entry" });
    });

    it("should handle empty response_json object", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Empty response test",
        response_json: {}
      };

      const expectedCacheEntry: LlmCache = {
        id: "cache-empty",
        prompt: "Empty response test",
        response_json: {},
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.insert).mockResolvedValue(expectedCacheEntry);

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.insert).toHaveBeenCalledWith(cacheData);
    });

    it("should handle very long prompts", async () => {
      const longPrompt = "a".repeat(1000);
      const cacheData: LlmCacheInsert = {
        prompt: longPrompt,
        response_json: { result: "success" }
      };

      const expectedCacheEntry: LlmCache = {
        id: "cache-long",
        prompt: longPrompt,
        response_json: { result: "success" },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.insert).mockResolvedValue(expectedCacheEntry);

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.insert).toHaveBeenCalledWith(cacheData);
    });
  });

  describe("findByPrompt", () => {
    it("should successfully find a cache entry by prompt", async () => {
      const prompt = "What is the capital of France?";
      const expectedCacheEntry: LlmCache = {
        id: "cache-123",
        prompt: "What is the capital of France?",
        response_json: { answer: "Paris", confidence: 0.95 },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.findByPrompt).mockResolvedValue(expectedCacheEntry);

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt });
      expect(llmCacheService.findByPrompt).toHaveBeenCalledTimes(1);
    });

    it("should return error when prompt parameter is missing", async () => {
      const result = await controller.findByPrompt("");

      expect(result).toEqual({ error: "Prompt parameter is required" });
      expect(llmCacheService.findByPrompt).not.toHaveBeenCalled();
    });

    it("should return error when prompt parameter is undefined", async () => {
      const result = await controller.findByPrompt(undefined as any);

      expect(result).toEqual({ error: "Prompt parameter is required" });
      expect(llmCacheService.findByPrompt).not.toHaveBeenCalled();
    });

    it("should return error when cache entry is not found", async () => {
      const prompt = "Non-existent prompt";

      vi.mocked(llmCacheService.findByPrompt).mockResolvedValue(null);

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual({ error: "Cache entry not found" });
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt });
    });

    it("should return error when service throws an exception", async () => {
      const prompt = "Test prompt";
      const errorMessage = "Database connection failed";

      vi.mocked(llmCacheService.findByPrompt).mockRejectedValue(new Error(errorMessage));

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual({ error: errorMessage });
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt });
    });

    it("should return generic error message when service throws without message", async () => {
      const prompt = "Test prompt";

      vi.mocked(llmCacheService.findByPrompt).mockRejectedValue(new Error());

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual({ error: "Failed to find cache entry" });
    });

    it("should handle prompts with special characters", async () => {
      const prompt = "What's the meaning of 'life' & \"universe\"?";
      const expectedCacheEntry: LlmCache = {
        id: "cache-special",
        prompt: "What's the meaning of 'life' & \"universe\"?",
        response_json: { answer: "42" },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.findByPrompt).mockResolvedValue(expectedCacheEntry);

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt });
    });

    it("should handle very long prompts", async () => {
      const longPrompt = "a".repeat(1000);
      const expectedCacheEntry: LlmCache = {
        id: "cache-long",
        prompt: longPrompt,
        response_json: { result: "success" },
        expires_at: new Date("2025-10-22T12:00:00Z"),
        created_at: new Date("2025-10-21T12:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      vi.mocked(llmCacheService.findByPrompt).mockResolvedValue(expectedCacheEntry);

      const result = await controller.findByPrompt(longPrompt);

      expect(result).toEqual(expectedCacheEntry);
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt: longPrompt });
    });

    it("should handle whitespace-only prompts", async () => {
      const prompt = "   ";

      vi.mocked(llmCacheService.findByPrompt).mockResolvedValue(null);

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual({ error: "Cache entry not found" });
      expect(llmCacheService.findByPrompt).toHaveBeenCalledWith({ prompt });
    });
  });

  describe("flush", () => {
    it("should successfully flush cache entries and return count", async () => {
      const deletedCount = 5;

      vi.mocked(llmCacheService.flush).mockResolvedValue(deletedCount);

      const result = await controller.flush();

      expect(result).toEqual({ deletedCount });
      expect(llmCacheService.flush).toHaveBeenCalledTimes(1);
      expect(llmCacheService.flush).toHaveBeenCalledWith();
    });

    it("should return zero when no entries are deleted", async () => {
      const deletedCount = 0;

      vi.mocked(llmCacheService.flush).mockResolvedValue(deletedCount);

      const result = await controller.flush();

      expect(result).toEqual({ deletedCount: 0 });
      expect(llmCacheService.flush).toHaveBeenCalledTimes(1);
    });

    it("should return error when service throws an exception", async () => {
      const errorMessage = "Database connection failed";

      vi.mocked(llmCacheService.flush).mockRejectedValue(new Error(errorMessage));

      const result = await controller.flush();

      expect(result).toEqual({ error: errorMessage });
      expect(llmCacheService.flush).toHaveBeenCalledTimes(1);
    });

    it("should return generic error message when service throws without message", async () => {
      vi.mocked(llmCacheService.flush).mockRejectedValue(new Error());

      const result = await controller.flush();

      expect(result).toEqual({ error: "Failed to flush cache entries" });
    });

    it("should handle large deletion counts", async () => {
      const deletedCount = 10000;

      vi.mocked(llmCacheService.flush).mockResolvedValue(deletedCount);

      const result = await controller.flush();

      expect(result).toEqual({ deletedCount: 10000 });
      expect(llmCacheService.flush).toHaveBeenCalledTimes(1);
    });
  });

  describe("error handling edge cases", () => {
    it("should handle non-Error exceptions in insertCacheEntry", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Test prompt",
        response_json: { test: "data" }
      };

      vi.mocked(llmCacheService.insert).mockRejectedValue("String error");

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual({ error: "Failed to insert cache entry" });
    });

    it("should handle non-Error exceptions in findByPrompt", async () => {
      const prompt = "Test prompt";

      vi.mocked(llmCacheService.findByPrompt).mockRejectedValue("String error");

      const result = await controller.findByPrompt(prompt);

      expect(result).toEqual({ error: "Failed to find cache entry" });
    });

    it("should handle non-Error exceptions in flush", async () => {
      vi.mocked(llmCacheService.flush).mockRejectedValue("String error");

      const result = await controller.flush();

      expect(result).toEqual({ error: "Failed to flush cache entries" });
    });

    it("should handle null errors", async () => {
      const cacheData: LlmCacheInsert = {
        prompt: "Test prompt",
        response_json: { test: "data" }
      };

      vi.mocked(llmCacheService.insert).mockRejectedValue(null);

      const result = await controller.insertCacheEntry(cacheData);

      expect(result).toEqual({ error: "Failed to insert cache entry" });
    });
  });
});
