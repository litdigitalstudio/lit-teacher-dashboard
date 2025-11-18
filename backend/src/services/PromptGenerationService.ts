import { Inject, Service } from "@tsed/di";
import { $log } from "@tsed/logger";
import { jsonrepair } from "jsonrepair";

import { LlmCacheService } from "./LlmCacheService.js";

export interface PromptOptions {
  model?: string;
  region?: string;
  temperature?: number;
  timeout?: number;
  retries?: number;
  initialDelay?: number;
}

export interface PromptResult {
  success: boolean;
  content: string;
  error?: string;
}

@Service()
export class PromptGenerationService {
  @Inject()
  llmCacheService: LlmCacheService;

  /**
   * Generate content using AWS Bedrock LLM
   * @param prompt The formatted prompt to send to the LLM
   * @param options Configuration options for the LLM request
   * @returns PromptResult with content or error
   */
  async generatePrompt(prompt: string, options: PromptOptions = {}): Promise<PromptResult> {
    const {
      model = process.env.MODEL_ID,
      region = process.env.AWS_REGION,
      temperature = 0,
      timeout = 20000,
      retries = 3,
      initialDelay = 1000
    } = options;

    if (!model || !region) {
      const missingConfig = [];
      if (!model) missingConfig.push("MODEL_ID");
      if (!region) missingConfig.push("AWS_REGION");

      $log.warn({
        msg: "LLM configuration missing, returning empty response",
        missingConfig
      });

      return {
        success: true,
        content: ""
      };
    }

    try {
      // Dynamically import LangChain Bedrock
      const { ChatBedrockConverse } = await import("@langchain/aws");
      const llm = new ChatBedrockConverse({ model, region, temperature });

      // Retry logic with exponential backoff
      let retriesLeft = retries;
      let delay = initialDelay;
      let lastError: Error | null = null;

      while (retriesLeft > 0) {
        try {
          const timeoutPromise = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("LLM request timed out")), timeout));

          $log.info({
            msg: "Invoking LLM for prompt generation",
            attempt: retries - retriesLeft + 1,
            retriesLeft
          });

          const resp = await Promise.race([llm.invoke(prompt), timeoutPromise]);

          // Extract content from response
          let responseContent = "";
          if (resp && typeof resp === "object" && "content" in resp) {
            responseContent = typeof (resp as any).content === "string" ? (resp as any).content : String((resp as any).content ?? "");
          } else {
            responseContent = String(resp ?? "");
          }

          $log.info({ msg: "LLM generation completed successfully" });

          return {
            success: true,
            content: responseContent
          };
        } catch (retryErr: any) {
          lastError = retryErr;
          retriesLeft--;

          // Check if it's a rate limiting error
          const isRateLimitError =
            retryErr.message?.includes("Too many tokens") ||
            retryErr.message?.includes("rate limit") ||
            retryErr.message?.includes("Please try");

          if (isRateLimitError && retriesLeft > 0) {
            $log.warn({
              msg: `Rate limited, retrying in ${delay}ms`,
              retriesLeft,
              error: retryErr.message
            });
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2; // Exponential backoff
          } else if (!isRateLimitError) {
            // Non-rate-limit error, don't retry
            throw retryErr;
          }
        }
      }

      // If we exhausted all retries
      throw lastError || new Error("Failed after maximum retries");
    } catch (error: any) {
      $log.error({
        msg: "LLM generation failed",
        error: error.message,
        stack: error.stack
      });

      return {
        success: false,
        content: "",
        error: error.message
      };
    }
  }

  /**
   * Parse JSON response from LLM, handling common formatting issues
   * Uses jsonrepair library to automatically fix malformed JSON
   * @param rawLlmResponse Raw LLM response content
   * @returns Parsed JSON object or null if parsing fails
   */
  parseJsonResponse<JsonResponseShape = any>(rawLlmResponse: string): JsonResponseShape | null {
    try {
      // jsonrepair handles common issues automatically
      const repairedJson = jsonrepair(rawLlmResponse);
      const parsed = JSON.parse(repairedJson);

      $log.info({ msg: "Successfully parsed LLM JSON response" });
      return parsed;
    } catch (error: any) {
      $log.error({
        msg: "Failed to parse LLM response as JSON",
        error: error.message,
        response: rawLlmResponse
      });
      return null;
    }
  }

  /**
   * Format a prompt template with variables using LangChain PromptTemplate
   * @param templateString The prompt template with {variable} placeholders
   * @param templateVariables Object with variable values
   * @returns Formatted prompt string
   */
  async formatPrompt(templateString: string, templateVariables: Record<string, any>): Promise<string> {
    try {
      const { PromptTemplate } = await import("@langchain/core/prompts");

      const promptTemplate = new PromptTemplate({
        inputVariables: Object.keys(templateVariables),
        template: templateString
      });

      const formattedPrompt = await promptTemplate.format(templateVariables);
      $log.info({ msg: "Prompt template formatted successfully" });
      return formattedPrompt;
    } catch (error: any) {
      $log.error({
        msg: "Failed to format prompt template",
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Generate and parse JSON response in one call
   * Uses LLM cache to avoid redundant API calls
   * @param formattedPrompt The formatted prompt
   * @param llmOptions LLM configuration options
   * @returns Parsed JSON object or null
   */
  async generateAndParseJson<ExpectedJsonShape = any>(
    formattedPrompt: string,
    llmOptions: PromptOptions = {}
  ): Promise<{ success: boolean; data: ExpectedJsonShape | null; error?: string }> {
    // Check cache first
    try {
      $log.info({ msg: "Checking LLM cache for existing response" });
      const cachedEntry = await this.llmCacheService.findByPrompt({ prompt_raw: formattedPrompt });

      if (cachedEntry) {
        $log.info({ msg: "LLM response found in cache, skipping generation" });
        return {
          success: true,
          data: cachedEntry.response_json as ExpectedJsonShape
        };
      }

      $log.info({ msg: "Cache miss - no cached response found" });
    } catch (cacheError: any) {
      // Log but don't fail if cache lookup fails
      $log.warn({
        msg: "Failed to check LLM cache, proceeding with generation",
        error: cacheError.message,
        stack: cacheError.stack
      });
    }

    // Cache miss - generate new response
    const generationResult = await this.generatePrompt(formattedPrompt, llmOptions);

    if (!generationResult.success) {
      return {
        success: false,
        data: null,
        error: generationResult.error
      };
    }

    const parsedJsonObject = this.parseJsonResponse<ExpectedJsonShape>(generationResult.content);

    if (parsedJsonObject === null) {
      return {
        success: false,
        data: null,
        error: "Failed to parse JSON response"
      };
    }

    // Store in cache for future use
    try {
      await this.llmCacheService.insert({
        prompt_raw: formattedPrompt,
        response_json: parsedJsonObject as Record<string, any>
      });
      $log.info({ msg: "LLM response cached successfully" });
    } catch (cacheError: any) {
      // Log but don't fail if cache insert fails
      $log.warn({
        msg: "Failed to cache LLM response",
        error: cacheError.message
      });
    }

    return {
      success: true,
      data: parsedJsonObject
    };
  }

  /**
   * Process multiple items with LLM generation in either parallel or sequential mode
   * @param itemsToProcess Array of items to process
   * @param processingFunction Function that takes an item and returns a Promise
   * @param batchOptions Configuration for batch processing
   * @returns Array of results
   */
  async processBatch<InputItem, OutputResult>(
    itemsToProcess: InputItem[],
    processingFunction: (item: InputItem) => Promise<OutputResult>,
    batchOptions: {
      useParallel?: boolean;
      delayBetweenRequests?: number;
    } = {}
  ): Promise<OutputResult[]> {
    const { useParallel = process.env.USE_PARALLEL_LLM === "true", delayBetweenRequests = 500 } = batchOptions;

    $log.info({
      msg: "Processing batch with LLM",
      itemCount: itemsToProcess.length,
      mode: useParallel ? "parallel" : "sequential"
    });

    if (useParallel) {
      // Parallel processing - faster but may hit rate limits
      $log.info({ msg: "Processing items in parallel" });
      return await Promise.all(itemsToProcess.map(processingFunction));
    } else {
      // Sequential processing - slower but avoids rate limits
      $log.info({ msg: "Processing items sequentially" });
      const processedResults: OutputResult[] = [];

      for (const item of itemsToProcess) {
        const processedResult = await processingFunction(item);
        processedResults.push(processedResult);

        // Add delay between requests to avoid rate limiting
        if (processedResults.length < itemsToProcess.length) {
          await new Promise((resolve) => setTimeout(resolve, delayBetweenRequests));
        }
      }

      return processedResults;
    }
  }
}
