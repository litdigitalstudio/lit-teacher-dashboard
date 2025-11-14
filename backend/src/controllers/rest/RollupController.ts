import { Controller } from "@tsed/di";
import { Inject } from "@tsed/di";
import { $log } from "@tsed/logger";
import { PathParams } from "@tsed/platform-params";
import { ArrayOf, CollectionOf, Get, OperationId, Property, Required, Returns } from "@tsed/schema";

import { JwtAuth } from "../../decorators/AuthDecorator.js";
import { ClassRollup } from "../../models/ClassRollup.js";
import { ErrorTypeCauseRef } from "../../models/ErrorTypeCauseRef.js";
import { ExplanationResponse } from "../../models/ExplanationResponse.js";
import { InstructionalRulesRef } from "../../models/InstructionalRulesRef.js";
import { FocusStudent, RecommendationHow, RecommendationNextTry, RecommendationWhatToDo } from "../../models/RecommendationResponse.js";
import { ClassRollupService } from "../../services/ClassRollupService.js";
import { ConsonantConfusionsRefService } from "../../services/ConsonantConfusionsRefService.js";
import { ErrorTypeCauseRefService } from "../../services/ErrorTypeCauseRefService.js";
import { InstructionalRulesRefService } from "../../services/InstructionalRulesRefService.js";
import { PromptGenerationService } from "../../services/PromptGenerationService.js";
import { RollupPromptService } from "../../services/RollupPromptService.js";
import { StudentRollupService } from "../../services/StudentRollupService.js";
import { VowelConfusionsRefService } from "../../services/VowelConfusionsRefService.js";

class ExplainResponse {
  @Required()
  @Property()
  class_id: string;

  @Required()
  @Property()
  error_type_id: string;

  @Required()
  @Property()
  error_type_name: string;

  @Property()
  @Required()
  explanation: ExplanationResponse;
}

class RecommendResponse {
  @Required()
  @Property()
  class_id: string;

  @Required()
  @Property()
  error_type_id: string;

  @Required()
  @Property()
  error_type_name: string;

  @Property()
  @Required()
  routine_title: string;

  @Property()
  @Required()
  @ArrayOf(FocusStudent)
  students_to_focus: FocusStudent[];

  @Property()
  @Required()
  what_to_do: RecommendationWhatToDo;

  @Property()
  @Required()
  next_try: RecommendationNextTry;

  @Property()
  @Required()
  how: RecommendationHow;

  @Property()
  @Required()
  @CollectionOf(String)
  look_and_listen_for: string[];

  @Property()
  @Required()
  @CollectionOf(String)
  release_to_students: string[];

  @Property()
  @Required()
  why_this_works: string;
}

@Controller("/rollups")
@JwtAuth()
export class RollupController {
  @Inject()
  classRollupService: ClassRollupService;

  @Inject()
  studentRollupService: StudentRollupService;

  @Inject()
  promptGenerationService: PromptGenerationService;

  @Inject()
  rollupPromptService: RollupPromptService;

  @Inject()
  instructionalRulesRefService: InstructionalRulesRefService;

  @Inject()
  errorTypeCauseRefService: ErrorTypeCauseRefService;

  @Inject()
  consonantConfusionsRefService: ConsonantConfusionsRefService;

  @Inject()
  vowelConfusionsRefService: VowelConfusionsRefService;

  MODEL_ID = process.env.MODEL_ID;
  AWS_REGION = process.env.AWS_REGION;

  /**
   * GET /insights/:class_id/explain/:error_type_id
   * Returns class-level rollups explanation
   */
  @Get("/:class_id/explain/:error_type_id")
  @OperationId("getExplain")
  @(Returns(200, ExplainResponse).Description("Class-level rollups explanation"))
  async getExplain(@PathParams("class_id") class_id?: string, @PathParams("error_type_id") error_type_id?: string): Promise<any> {
    try {
      $log.info({ msg: `Fetching rollup explanation for class_id ${class_id} and error_type_id ${error_type_id}` });

      const classRollup: ClassRollup = await this.classRollupService.findByClassIdAndErrorTypeId(class_id!, error_type_id!);
      $log.info({ msg: `Found class rollup`, error_type_name: classRollup.error_type_name });

      const students = await this.studentRollupService.findStudentsByClassIdAndErrorType(class_id!, error_type_id!);
      $log.info({ msg: `Found ${students.length} students for explanation` });

      const { cause, instructionalRef, hasSpanishCause, hasSouthernCause } = await this.getCauseAndInstructionalRef(
        classRollup.error_type_id,
        classRollup
      );

      const explanation = await this.rollupPromptService.generateExplanation(
        classRollup,
        students,
        instructionalRef,
        cause,
        hasSpanishCause,
        hasSouthernCause
      );
      $log.info({ msg: `Generated explanation`, has_explanation: !!explanation });

      return { explanation, class_id, error_type_id, error_type_name: classRollup.error_type_name };
    } catch (error) {
      $log.error({ msg: "Failed to load class-level rollup explanation", error });
      return { error: "Failed to load rollup explanation." };
    }
  }

  /**
   * GET /insights/:class_id/recommend/:error_type_id
   * Returns class-level rollups recommendations
   */
  @Get("/:class_id/recommend/:error_type_id")
  @OperationId("getRecommend")
  @(Returns(200, RecommendResponse).Description("Class-level rollups recommendations"))
  async getRecommend(@PathParams("class_id") class_id?: string, @PathParams("error_type_id") error_type_id?: string): Promise<any> {
    try {
      $log.info({ msg: `Fetching rollup recommendations for class_id ${class_id} and error_type_id ${error_type_id}` });

      const classRollup: ClassRollup = await this.classRollupService.findByClassIdAndErrorTypeId(class_id!, error_type_id!);
      $log.info({ msg: `Found class rollup`, error_type_name: classRollup.error_type_name });

      // Fetch causes and instructional rules for this error type
      const { instructionalRef } = await this.getCauseAndInstructionalRef(classRollup.error_type_id, classRollup);

      // Fetch relevant students for this error type
      const students = await this.studentRollupService.findStudentsByClassIdAndErrorType(class_id!, error_type_id!);
      $log.info({ msg: `Found ${students.length} students for recommendations` });

      // Generate recommendations using LLM with instructional rules data
      const recommendation = await this.rollupPromptService.generateRecommendations(classRollup, instructionalRef, students);

      return {
        ...recommendation,
        class_id,
        error_type_id,
        error_type_name: classRollup.error_type_name
      };
    } catch (error) {
      $log.error({ msg: "Failed to load class-level rollup recommendations", error });
      return { error: "Failed to load rollup recommendations." };
    }
  }

  /**
   * Private helper to fetch cause and instructional reference for an error type by class_rollup behavior
   */
  private async getCauseAndInstructionalRef(
    error_type_id: string,
    classRollup: ClassRollup
  ): Promise<{
    cause: ErrorTypeCauseRef;
    instructionalRef: InstructionalRulesRef;
    hasSpanishCause: boolean;
    hasSouthernCause: boolean;
  }> {
    let cause_id: number | null = null;

    const top_confusion = classRollup.top1_confusion || classRollup.top2_confusion || classRollup.top3_confusion;

    switch (error_type_id) {
      case "E001": // Substitution
        if (!top_confusion) {
          throw new Error(`No confusion data found in class rollup for error_type_id ${error_type_id}`);
        }
        const vowel = await this.vowelConfusionsRefService.findByTopVowelConfusion(top_confusion);
        cause_id = vowel?.top1_cause_id || null;
        break;
      case "E002": // Substitution
        if (!top_confusion) {
          throw new Error(`No confusion data found in class rollup for error_type_id ${error_type_id}`);
        }
        const consonant = await this.consonantConfusionsRefService.findByTopConsonantConfusion(top_confusion);
        cause_id = consonant?.top1_cause_id || null;
        break;
      case "E003": // Deletion
      case "E005": // Insertion
      case "E006": // Insertion
        // Get all cause_ids WHERE error_type_id = step 1 result (from error_type_cause_ref) 4. Select the cause_id with the lowest number
        const lowest_cause = await this.errorTypeCauseRefService.findLowestByErrorTypeId(error_type_id);
        cause_id = lowest_cause?.cause_id || null;
        break;
      default:
        cause_id = null;
    }

    if (!cause_id) {
      throw new Error(`No cause_id found for error_type_id ${error_type_id} with class rollup data`);
    }

    // Get all cause_ids WHERE error_type_id = step 1 result, ranked by weight/priority
    // Check if cause_id = 6 (Spanish influence) appears as the #2 or #3 cause
    // Check if cause_id = 7 (Southern dialect) appears as the #2 or #3 cause
    const allCauses = await this.errorTypeCauseRefService.findAllByErrorTypeId(error_type_id);
    const hasSpanishCause = allCauses.slice(1, 3).some((cause) => cause.cause_id === 6);
    const hasSouthernCause = allCauses.slice(1, 3).some((cause) => cause.cause_id === 7);

    const cause = await this.errorTypeCauseRefService.findByErrorTypeIdAndCauseId(error_type_id, cause_id);
    if (!cause) {
      throw new Error(`No cause found for error_type_id ${error_type_id} and cause_id ${cause_id}`);
    }

    // Fetch instructional rules map for this error type
    const instructionalRules = await this.instructionalRulesRefService.findByCauseId(cause.cause_id);
    const instructionalRef = instructionalRules.length > 0 ? instructionalRules[0] : null;
    if (!instructionalRef) {
      throw new Error(`No instructional rules found for cause_id ${cause.cause_id}`);
    }

    return { cause, instructionalRef, hasSpanishCause, hasSouthernCause };
  }
}
