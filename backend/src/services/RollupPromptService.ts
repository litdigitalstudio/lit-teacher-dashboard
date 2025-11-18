import { Service } from "@tsed/di";
import { Inject } from "@tsed/di";
import { $log } from "@tsed/logger";
import { ErrorTypeCauseRef } from "src/models/ErrorTypeCauseRef.js";

import { ClassRollup } from "../models/ClassRollup.js";
import { ExplanationResponse } from "../models/ExplanationResponse.js";
import { InstructionalRulesRef } from "../models/InstructionalRulesRef.js";
import { FocusStudent, RecommendationResponse } from "../models/RecommendationResponse.js";
import { StudentRollup } from "../models/StudentRollup.js";
import { EXPLANATION_PROMPT } from "../prompts/explanation.prompt.js";
import { RECOMMENDATIONS_PROMPT } from "../prompts/recommendations.prompt.js";
import { PromptGenerationService } from "./PromptGenerationService.js";

/**
 * Service for generating LLM-powered prompts for rollup endpoints
 * Centralizes prompt template management and LLM interaction logic
 */
@Service()
export class RollupPromptService {
  @Inject()
  promptGenerationService: PromptGenerationService;

  MODEL_ID = process.env.MODEL_ID;
  AWS_REGION = process.env.AWS_REGION;

  /**
   * Generate fallback explanation payload when LLM is unavailable
   */
  private getFallbackExplanation(classRollup: ClassRollup): ExplanationResponse {
    return {
      heading: {
        text: `Focus on ${classRollup.error_type_name || ""}`,
        emphasis: "Focused practice"
      },
      what: {
        title: classRollup.error_type_name || "",
        body: `${classRollup.error_type_name || ""} means students are still building this phonics skill. For example, two students showed this pattern in recent work.`
      },
      why_to_address: {
        importance: "When students show this pattern, it's harder for them to read words accurately and fluently.",
        class_impact: `In your class, this affected ${classRollup.students_affected_count ?? 0} students (${(classRollup as any).students_affected_pct ?? 0}%). See Bloom's Math Here.`,
        closing: "Strengthening this skill will have a positive effect on your class overall."
      },
      why_is_it_happening: {
        bullets: [
          "Students are still building their decoding and sound-mapping skills.",
          "They need more practice applying sounds consistently."
        ],
        language_variation_notes: []
      }
    };
  }

  /**
   * Generate fallback recommendation payload when LLM is unavailable
   */
  private getFallbackRecommendation(
    classRollup: ClassRollup,
    instructionalRule: InstructionalRulesRef | null,
    focusStudents: FocusStudent[]
  ): RecommendationResponse {
    const routine = instructionalRule?.primary_ufli_routine || "Blending";
    const action = instructionalRule?.instructional_action_input || "Successive Blending";
    return {
      routine_title: `UFLI Routine ${routine}`,
      students_to_focus: focusStudents,
      what_to_do: {
        listen_for: [
          `While executing your planned ${routine} routine, listen for: Can students say the full word when they are blending orally?`
        ]
      },
      next_try: {
        title: `If not, try: ${action}`,
        subtitle: "Blend one phoneme at a time until the full word is formed"
      },
      how: {
        steps: [
          "Consider modeling with the first word on your blending list",
          "You might say the first phoneme → student repeats",
          "One approach: Add the vowel and blend → student attempts",
          "Add the final phoneme and read the whole word"
        ]
      },
      look_and_listen_for: [
        "Are students able to hold each sound in their mind as they build toward the full word?",
        "Do they blend smoothly without pausing between phonemes?"
      ],
      release_to_students: [
        "Consider giving an individual turn to one of your focus students",
        "You might keep using this structure during blending routines all week"
      ],
      why_this_works: "Adding one phoneme at a time reduces cognitive load as students are still building blending skills."
    };
  }

  /**
   * Generate Sections 1–4 payload for a class rollup
   * Returns structured object matching UI schema; fallback returns the same shape
   */
  async generateExplanation(
    classRollup: ClassRollup,
    relevantStudents: StudentRollup[],
    instructionalRulesRef: InstructionalRulesRef,
    cause: ErrorTypeCauseRef,
    hasSpanishCause: boolean,
    hasSouthernCause: boolean
  ): Promise<ExplanationResponse> {
    if (!this.MODEL_ID || !this.AWS_REGION || relevantStudents.length === 0) {
      $log.warn({
        msg: "Using fallback explanation payload",
        reasons: {
          missing_model_id: !this.MODEL_ID,
          missing_aws_region: !this.AWS_REGION,
          no_students: relevantStudents.length === 0
        }
      });
      return this.getFallbackExplanation(classRollup);
    }

    try {
      // Derive student name lists for templates that reference them
      const studentNames = (relevantStudents || [])
        .map((student: any) => student?.student_name ?? [student?.first_name, student?.last_name].filter(Boolean).join(" "))
        .filter((name: string) => typeof name === "string" && name.trim().length > 0);

      const templateVars = {
        error_type_name: classRollup.error_type_name,
        description: (classRollup as any).description ?? "",
        student_names_short: studentNames.slice(0, 2).join(" and ") || "",
        student_names_list: studentNames.slice(0, 3).join(", ") || "",
        skill_domain: (classRollup as any).skill_domain ?? "",
        top_confusion:
          [classRollup.top1_confusion, classRollup.top2_confusion, classRollup.top3_confusion].filter(Boolean).join(", ") || "",
        representative_examples_json: JSON.stringify(classRollup.representative_examples_json || []),
        students_affected_count: classRollup.students_affected_count ?? 0,
        students_affected_pct: (classRollup.students_affected_pct ?? 0) * 100,
        impact: instructionalRulesRef.impact ?? "",
        primary_ufli_routine: instructionalRulesRef.primary_ufli_routine ?? "",
        instructional_action_input: instructionalRulesRef.instructional_action_input ?? "",
        cause: cause.cause ?? "",
        has_spanish_cause_secondary: hasSpanishCause ? "TRUE" : "FALSE",
        has_southern_cause_secondary: hasSouthernCause ? "TRUE" : "FALSE"
      };

      $log.info({ msg: "Generating explanation", error_type_id: classRollup.error_type_id });

      const formattedPrompt = await this.promptGenerationService.formatPrompt(EXPLANATION_PROMPT, templateVars);
      $log.info({ msg: "Formatted explanation prompt", prompt: formattedPrompt });

      const result = await this.promptGenerationService.generateAndParseJson<ExplanationResponse>(formattedPrompt, {
        model: this.MODEL_ID,
        region: this.AWS_REGION,
        temperature: 0
      });
      $log.info({ msg: "LLM explanation response", response: result });

      if (result.success && result.data) {
        const payload = result.data;
        $log.info({ msg: "Successfully generated explanation (Sections 1–4)", error_type_id: classRollup.error_type_id });
        return payload;
      } else {
        $log.error({ msg: "Failed to generate explanation", error: result.error });
        return this.getFallbackExplanation(classRollup);
      }
    } catch (error: any) {
      $log.error({ msg: "LLM generation failed for explanation", error: error.message });
      return this.getFallbackExplanation(classRollup);
    }
  }

  /**
   * Generate instructional recommendations based on class rollup and instructional rules
   * Returns string array with fallback recommendations if LLM unavailable
   */
  async generateRecommendations(
    classRollup: ClassRollup,
    instructionalRule: InstructionalRulesRef | null,
    relevantStudents: StudentRollup[]
  ): Promise<RecommendationResponse> {
    // Build focus students from relevantStudents (preferred) or representative examples (fallback)
    const focusStudents =
      Array.isArray(relevantStudents) && relevantStudents.length > 0
        ? relevantStudents.slice(0, 4).map((student: any) => ({
            student_id: student?.student_id ?? "",
            student_name: student?.student_name ?? [student?.first_name, student?.last_name].filter(Boolean).join(" "),
            student_color: student?.student_color ?? ""
          }))
        : Array.isArray((classRollup as any).representative_examples_json)
          ? (classRollup as any).representative_examples_json.slice(0, 4).map((example: any) => ({
              student_id: example?.student_id ?? "",
              student_name: example?.student_name ?? "",
              student_color: example?.student_color ?? ""
            }))
          : [];

    if (!this.MODEL_ID || !this.AWS_REGION || !instructionalRule) {
      if (!instructionalRule) {
        $log.warn({ msg: `No instructional rule found for error_type_id: ${classRollup.error_type_id}` });
      }
      return this.getFallbackRecommendation(classRollup, instructionalRule, focusStudents);
    }

    try {
      const templateVars = {
        error_type_name: classRollup.error_type_name,
        primary_ufli_routine: instructionalRule.primary_ufli_routine,
        instructional_action_input: instructionalRule.instructional_action_input,
        observable_action_step: instructionalRule.observable_action_step,
        impact: instructionalRule.impact,
        action_reference: instructionalRule.action_reference || "",
        bloom_link: instructionalRule.bloom_link || "",
        phoneme_source: instructionalRule.phoneme_source || "",
        top_confusion:
          [classRollup.top1_confusion, classRollup.top2_confusion, classRollup.top3_confusion].filter(Boolean).join(", ") || "",
        voicing: classRollup.voicing || "",
        place: classRollup.place || "",
        manner: classRollup.manner || "",
        avg_error_pct_class: (classRollup.avg_error_pct_class ?? 0) * 100,
        students_affected_count: classRollup.students_affected_count ?? 0,
        representative_examples_json: JSON.stringify(classRollup.representative_examples_json || []),
        focus_students_json: JSON.stringify(focusStudents)
      };

      $log.info({ msg: "Generating recommendations", error_type_id: classRollup.error_type_id });

      const formattedPrompt = await this.promptGenerationService.formatPrompt(RECOMMENDATIONS_PROMPT, templateVars);

      const result = await this.promptGenerationService.generateAndParseJson<RecommendationResponse>(formattedPrompt, {
        model: this.MODEL_ID,
        region: this.AWS_REGION,
        temperature: 0
      });

      if (result.success && result.data) {
        $log.info({ msg: "Successfully generated recommendations", error_type_id: classRollup.error_type_id });
        return result.data;
      } else {
        $log.error({ msg: "Failed to generate recommendations", error: result.error });
        return this.getFallbackRecommendation(classRollup, instructionalRule, focusStudents);
      }
    } catch (error: any) {
      $log.error({ msg: "LLM generation failed for recommendations", error: error.message });
      return this.getFallbackRecommendation(classRollup, instructionalRule, focusStudents);
    }
  }
}
