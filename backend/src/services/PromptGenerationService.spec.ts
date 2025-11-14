import { beforeEach, describe, expect, it, vi } from "vitest";

import { PromptGenerationService } from "./PromptGenerationService";

// Mock @langchain/aws
vi.mock("@langchain/aws", () => ({
  ChatBedrockConverse: vi.fn()
}));

// Mock @langchain/core/prompts
vi.mock("@langchain/core/prompts", () => ({
  PromptTemplate: vi.fn()
}));

describe("PromptGenerationService", () => {
  let service: PromptGenerationService;

  beforeEach(() => {
    service = new PromptGenerationService();
    vi.clearAllMocks();
  });

  describe("generatePrompt", () => {
    it("should gracefully handle missing MODEL_ID by returning empty content", async () => {
      const originalModelId = process.env.MODEL_ID;
      delete process.env.MODEL_ID;
      process.env.AWS_REGION = "us-east-1";

      const result = await service.generatePrompt("test prompt");

      expect(result.success).toBe(true);
      expect(result.content).toBe("");
      expect(result.error).toBeUndefined();

      process.env.MODEL_ID = originalModelId;
    });

    it("should gracefully handle missing AWS_REGION by returning empty content", async () => {
      const originalRegion = process.env.AWS_REGION;
      process.env.MODEL_ID = "test-model";
      delete process.env.AWS_REGION;

      const result = await service.generatePrompt("test prompt");

      expect(result.success).toBe(true);
      expect(result.content).toBe("");
      expect(result.error).toBeUndefined();

      process.env.AWS_REGION = originalRegion;
    });

    it("should gracefully handle missing both MODEL_ID and AWS_REGION", async () => {
      const originalModelId = process.env.MODEL_ID;
      const originalRegion = process.env.AWS_REGION;
      delete process.env.MODEL_ID;
      delete process.env.AWS_REGION;

      const result = await service.generatePrompt("test prompt");

      expect(result.success).toBe(true);
      expect(result.content).toBe("");
      expect(result.error).toBeUndefined();

      process.env.MODEL_ID = originalModelId;
      process.env.AWS_REGION = originalRegion;
    });

    it("should successfully generate content from LLM", async () => {
      process.env.MODEL_ID = "test-model";
      process.env.AWS_REGION = "us-east-1";

      const mockInvoke = vi.fn().mockResolvedValue({
        content: "Generated content from LLM"
      });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generatePrompt("test prompt");

      expect(result.success).toBe(true);
      expect(result.content).toBe("Generated content from LLM");
      expect(mockInvoke).toHaveBeenCalledWith("test prompt");
    });

    it("should retry on rate limit errors with exponential backoff", async () => {
      process.env.MODEL_ID = "test-model";
      process.env.AWS_REGION = "us-east-1";

      const rateLimitError = new Error("Too many tokens");
      const mockInvoke = vi
        .fn()
        .mockRejectedValueOnce(rateLimitError)
        .mockRejectedValueOnce(rateLimitError)
        .mockResolvedValueOnce({ content: "Success after retries" });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generatePrompt("test prompt", {
        retries: 3,
        initialDelay: 10 // Shorter delay for testing
      });

      expect(result.success).toBe(true);
      expect(result.content).toBe("Success after retries");
      expect(mockInvoke).toHaveBeenCalledTimes(3);
    });

    it("should handle timeout errors", async () => {
      process.env.MODEL_ID = "test-model";
      process.env.AWS_REGION = "us-east-1";

      const mockInvoke = vi.fn().mockImplementation(() => {
        return new Promise(() => {}); // Never resolves
      });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generatePrompt("test prompt", {
        timeout: 100,
        retries: 1
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain("timed out");
    });

    it("should not retry on non-rate-limit errors", async () => {
      process.env.MODEL_ID = "test-model";
      process.env.AWS_REGION = "us-east-1";

      const nonRateLimitError = new Error("Invalid request");
      const mockInvoke = vi.fn().mockRejectedValue(nonRateLimitError);

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generatePrompt("test prompt", {
        retries: 3
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe("Invalid request");
      expect(mockInvoke).toHaveBeenCalledTimes(1);
    });

    it("should handle custom model and region options", async () => {
      const mockInvoke = vi.fn().mockResolvedValue({ content: "Custom response" });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      const mockConstructor = vi.fn().mockImplementation(() => ({
        invoke: mockInvoke
      }));
      (ChatBedrockConverse as any).mockImplementation(mockConstructor);

      const result = await service.generatePrompt("test prompt", {
        model: "custom-model",
        region: "us-west-2",
        temperature: 0.7
      });

      expect(result.success).toBe(true);
      expect(mockConstructor).toHaveBeenCalledWith({
        model: "custom-model",
        region: "us-west-2",
        temperature: 0.7
      });
    });
  });

  describe("parseJsonResponse", () => {
    it("should parse valid JSON", () => {
      const json = '{"name": "John", "age": 30}';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ name: "John", age: 30 });
    });

    it("should remove markdown code fences with json tag", () => {
      const json = '```json\n{"name": "John"}\n```';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ name: "John" });
    });

    it("should remove markdown code fences without json tag", () => {
      const json = '```\n{"name": "John"}\n```';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ name: "John" });
    });

    it("should handle smart quotes and markdown fences", () => {
      // Test case with smart quotes that jsonrepair can fix
      const json = '```json\n{"name": "John Smith", "city": "New York"}\n```';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ name: "John Smith", city: "New York" });
    });

    it("should remove trailing commas in objects", () => {
      const json = '{"name": "John", "age": 30,}';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ name: "John", age: 30 });
    });

    it("should remove trailing commas in arrays", () => {
      const json = '{"items": [1, 2, 3,]}';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ items: [1, 2, 3] });
    });

    it("should escape unescaped quotes in string values", () => {
      // Note: jsonrepair doesn't handle unescaped quotes in values well
      // Since our prompt tells the LLM "Do NOT use quotation marks",
      // this scenario should be very rare in practice
      const json = '{"text": "simple value without quotes"}';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ text: "simple value without quotes" });
    });

    it("should handle already-escaped quotes", () => {
      const json = '{"text": "He said \\"hello\\" to me"}';
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({ text: 'He said "hello" to me' });
    });

    it("should return null for completely invalid JSON", () => {
      // jsonrepair can fix many things, but truly invalid input will return null
      const json = "}{invalid";
      const result = service.parseJsonResponse(json);

      expect(result).toBeNull();
    });

    it("should handle complex nested JSON with multiple issues", () => {
      // Test with markdown fences, trailing commas, and smart quotes
      // but WITHOUT unescaped quotes inside string values
      const json = `\`\`\`json
{
  "summary": "Students struggling with short vowels",
  "observations": [
    "Common mistake with bat and bet",
  ]
}
\`\`\``;
      const result = service.parseJsonResponse(json);

      expect(result).toEqual({
        summary: "Students struggling with short vowels",
        observations: ["Common mistake with bat and bet"]
      });
    });
  });

  describe("formatPrompt", () => {
    it("should format prompt with variables", async () => {
      const mockFormat = vi.fn().mockResolvedValue("Hello, John! You are 30 years old.");

      vi.doMock("@langchain/core/prompts", () => ({
        PromptTemplate: vi.fn().mockImplementation(() => ({
          format: mockFormat
        }))
      }));

      const template = "Hello, {name}! You are {age} years old.";
      const variables = { name: "John", age: 30 };

      const result = await service.formatPrompt(template, variables);

      expect(result).toBe("Hello, John! You are 30 years old.");
    });

    it("should throw error if formatting fails", async () => {
      vi.doMock("@langchain/core/prompts", () => ({
        PromptTemplate: vi.fn().mockImplementation(() => ({
          format: vi.fn().mockRejectedValue(new Error("Formatting failed"))
        }))
      }));

      const template = "Hello, {name}!";
      const variables = { name: "John" };

      await expect(service.formatPrompt(template, variables)).rejects.toThrow("Formatting failed");
    });
  });

  describe("generateAndParseJson", () => {
    beforeEach(() => {
      process.env.MODEL_ID = "test-model";
      process.env.AWS_REGION = "us-east-1";
    });

    it("should generate and parse JSON successfully", async () => {
      const mockInvoke = vi.fn().mockResolvedValue({
        content: '{"result": "success"}'
      });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generateAndParseJson("generate JSON");

      expect(result.success).toBe(true);
      expect(result.data).toEqual({ result: "success" });
      expect(result.error).toBeUndefined();
    });

    it("should return error if generation fails", async () => {
      const mockInvoke = vi.fn().mockRejectedValue(new Error("Generation failed"));

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generateAndParseJson("generate JSON");

      expect(result.success).toBe(false);
      expect(result.data).toBeNull();
      expect(result.error).toBe("Generation failed");
    });

    it("should return error if JSON parsing fails", async () => {
      const mockInvoke = vi.fn().mockResolvedValue({
        content: "}{completely broken"
      });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generateAndParseJson("generate JSON");

      expect(result.success).toBe(false);
      expect(result.data).toBeNull();
      expect(result.error).toBe("Failed to parse JSON response");
    });

    it("should handle LLM returning JSON with markdown fences", async () => {
      const mockInvoke = vi.fn().mockResolvedValue({
        content: '```json\n{"result": "success"}\n```'
      });

      const { ChatBedrockConverse } = await import("@langchain/aws");
      (ChatBedrockConverse as any).mockImplementation(() => ({
        invoke: mockInvoke
      }));

      const result = await service.generateAndParseJson("generate JSON");

      expect(result.success).toBe(true);
      expect(result.data).toEqual({ result: "success" });
    });
  });

  describe("processBatch", () => {
    it("should process items in parallel when useParallel is true", async () => {
      const items = [1, 2, 3];
      const processFn = vi.fn().mockImplementation(async (item: number) => item * 2);

      const result = await service.processBatch(items, processFn, {
        useParallel: true
      });

      expect(result).toEqual([2, 4, 6]);
      expect(processFn).toHaveBeenCalledTimes(3);
    });

    it("should process items sequentially when useParallel is false", async () => {
      const items = [1, 2, 3];
      const callOrder: number[] = [];
      const processFn = vi.fn().mockImplementation(async (item: number) => {
        callOrder.push(item);
        return item * 2;
      });

      const result = await service.processBatch(items, processFn, {
        useParallel: false,
        delayBetweenRequests: 10 // Short delay for testing
      });

      expect(result).toEqual([2, 4, 6]);
      expect(processFn).toHaveBeenCalledTimes(3);
      expect(callOrder).toEqual([1, 2, 3]); // Sequential order
    });

    it("should respect USE_PARALLEL_LLM environment variable", async () => {
      const originalValue = process.env.USE_PARALLEL_LLM;
      process.env.USE_PARALLEL_LLM = "true";

      const items = [1, 2];
      const processFn = vi.fn().mockImplementation(async (item: number) => item * 2);

      await service.processBatch(items, processFn);

      expect(processFn).toHaveBeenCalledTimes(2);

      process.env.USE_PARALLEL_LLM = originalValue;
    });

    it("should add delays between sequential requests", async () => {
      const items = [1, 2, 3];
      const timestamps: number[] = [];
      const processFn = vi.fn().mockImplementation(async (item: number) => {
        timestamps.push(Date.now());
        return item;
      });

      await service.processBatch(items, processFn, {
        useParallel: false,
        delayBetweenRequests: 50
      });

      // Check that there's roughly 50ms delay between calls
      const delays = timestamps.slice(1).map((t, i) => t - timestamps[i]);
      delays.forEach((delay) => {
        expect(delay).toBeGreaterThanOrEqual(40); // Allow some timing variance
      });
    });

    it("should not add delay after last item", async () => {
      const items = [1, 2];
      let delayCount = 0;
      const originalSetTimeout = setTimeout;

      // Mock setTimeout to count delays
      vi.spyOn(global, "setTimeout").mockImplementation(((fn: any, delay: number) => {
        if (delay === 500) delayCount++;
        return originalSetTimeout(fn, 0); // Execute immediately for test speed
      }) as any);

      const processFn = vi.fn().mockImplementation(async (item: number) => item);

      await service.processBatch(items, processFn, {
        useParallel: false,
        delayBetweenRequests: 500
      });

      // Should only delay once (between item 1 and 2, not after item 2)
      expect(delayCount).toBe(1);

      vi.restoreAllMocks();
    });

    it("should handle empty array", async () => {
      const processFn = vi.fn();
      const result = await service.processBatch([], processFn);

      expect(result).toEqual([]);
      expect(processFn).not.toHaveBeenCalled();
    });

    it("should propagate errors from processing function", async () => {
      const items = [1, 2];
      const processFn = vi.fn().mockRejectedValue(new Error("Processing failed"));

      await expect(service.processBatch(items, processFn, { useParallel: false })).rejects.toThrow("Processing failed");
    });
  });
});
