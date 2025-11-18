import { Controller, Inject } from "@tsed/di";
import { $log } from "@tsed/logger";
import { BodyParams } from "@tsed/platform-params";
import { OperationId, Post, Property, Required, Returns } from "@tsed/schema";

import { JwtAuth } from "../../decorators/AuthDecorator.js";
import { PromptGenerationService } from "../../services/PromptGenerationService.js";

class PromptAskRequestBody {
  @Required()
  @Property()
  prompt: string;
}

class PromptAskResponse {
  @Property()
  prompt: string;

  @Property()
  result: string;

  @Property()
  error?: string;
}

@Controller("/prompt")
@JwtAuth()
export class PromptController {
  @Inject()
  promptGenerationService: PromptGenerationService;

  /**
   * POST /prompt/ask
   * Body: { "prompt": "<string>" }
   */
  @Post("/ask")
  @OperationId("askPrompt")
  @(Returns(200, PromptAskResponse).Description("Execute a prompt using the configured LLM"))
  async ask(@BodyParams() body: PromptAskRequestBody): Promise<any> {
    try {
      const prompt = body?.prompt;
      if (!prompt || typeof prompt !== "string") {
        $log.warn({ msg: "Missing or invalid 'prompt' in request body" });
        return { error: "Failed to execute prompt." };
      }

      $log.info({ msg: `Executing /prompt/ask (prompt length: ${prompt.length})` });

      let result = "";

      // Use the prompt generation service with extended timeout for custom prompts
      const response = await this.promptGenerationService.generatePrompt(prompt, {
        timeout: 30000
      });

      if (response.success) {
        result = response.content;
        $log.info({ msg: "LLM generation completed for /prompt/ask" });
      } else {
        $log.error({ msg: "LLM generation failed for /prompt/ask", error: response.error });
        return { error: "Failed to execute prompt." };
      }

      return { prompt, result };
    } catch (e: any) {
      $log.error({ msg: "Failed to execute /prompt/ask", error: e?.message ?? e });
      return { error: "Failed to execute prompt." };
    }
  }
}
