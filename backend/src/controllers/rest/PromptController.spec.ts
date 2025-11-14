import { PlatformTest } from "@tsed/common";
import { PlatformKoa } from "@tsed/platform-koa";
import SuperTest from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

// ---- Mocks (must be at top level) ----
// Make the auth decorator a no-op for tests so we don't need real tokens
vi.mock("../../decorators/AuthDecorator.js", () => ({
  JwtAuth: () => () => {}
}));

// Mock functions
const mockInvoke = vi.fn();

// Mock classes
const MockChatBedrockConverse = vi.fn().mockImplementation(() => ({
  invoke: mockInvoke
}));

class MockPromptTemplate {
  constructor(config: any) {}
  async format(vars: Record<string, any>) {
    // Just return the first variable value as the formatted prompt
    return Object.values(vars)[0] || "";
  }
}

// Mock the modules
vi.mock("@langchain/aws", () => ({
  ChatBedrockConverse: MockChatBedrockConverse
}));

vi.mock("@langchain/core/prompts", () => ({
  PromptTemplate: MockPromptTemplate
}));

// Import the controller and service after setting up mocks
import { PromptGenerationService } from "../../services/PromptGenerationService";
import { PromptController } from "./PromptController";

// ---- Test suite ----
describe("PromptController", () => {
  let request: SuperTest.SuperTest<SuperTest.Test>;
  const ORIGINAL_ENV = { ...process.env };

  beforeAll(async () => {
    await PlatformTest.bootstrap(PlatformKoa, {
      mount: { "/": [PromptController] },
      middlewares: ["koa-bodyparser"],
      imports: [PromptGenerationService]
    })();
    request = SuperTest(PlatformTest.callback()) as any;
  });

  afterAll(async () => {
    process.env = ORIGINAL_ENV;
    await PlatformTest.reset();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...ORIGINAL_ENV }; // reset env between tests
  });

  it("returns an error object when body is missing 'prompt'", async () => {
    const res = await request.post("/prompt/ask").set("Content-Type", "application/json").send({});

    expect(res.status).toBe(200); // Controller always returns 200 with error body
    expect(res.body).toHaveProperty("error");
    expect(res.body.error).toMatch(/Failed to execute prompt/i);
  });

  it("returns {prompt, result} when MODEL_ID/AWS_REGION are set and LLM succeeds", async () => {
    process.env.MODEL_ID = "foo-model";
    process.env.AWS_REGION = "us-east-1";

    mockInvoke.mockResolvedValueOnce({ content: "MOCK_RESULT" });

    const res = await request.post("/prompt/ask").set("Content-Type", "application/json").send({ prompt: "Hello" });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ prompt: "Hello", result: "MOCK_RESULT" });
    expect(mockInvoke).toHaveBeenCalledTimes(1);
  });

  it("skips LLM when env vars missing and returns empty result with echoed prompt", async () => {
    delete process.env.MODEL_ID;
    delete process.env.AWS_REGION;

    const res = await request.post("/prompt/ask").set("Content-Type", "application/json").send({ prompt: "No envs" });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ prompt: "No envs", result: "" });
    expect(mockInvoke).not.toHaveBeenCalled();
  });

  it("returns error object when LLM throws", async () => {
    process.env.MODEL_ID = "foo-model";
    process.env.AWS_REGION = "us-east-1";

    mockInvoke.mockRejectedValueOnce(new Error("bedrock boom"));

    const res = await request.post("/prompt/ask").set("Content-Type", "application/json").send({ prompt: "Trigger failure" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("error");
    expect(res.body.error).toMatch(/Failed to execute prompt/i);
    expect(mockInvoke).toHaveBeenCalledTimes(1);
  });
});
