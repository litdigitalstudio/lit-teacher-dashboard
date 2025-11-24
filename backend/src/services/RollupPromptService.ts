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
    // Return static fallback example per request (ignores incoming classRollup data)
    return {
      class_id: "CVC_DEMO_001",
      error_type_id: "E002",
      error_type_name: "Consonant Substitution",
      heading: {
        text: "Strengthen Visual and Auditory Drill by contrasting confusables to build letter discrimination",
        emphasis: "contrasting confusables"
      },
      what: {
        title: "Consonant Substitution",
        text: "Consonant substitution means students are reading one consonant sound in place of another—they're substituting a different initial or final consonant sound than what's actually written. For example, Aaliyah P. read 'dap' instead of 'tap' and Marcus K. read 'ben' instead of 'pen.'"
      },
      why_to_address: {
        importance:
          "When students substitute consonant sounds, it's harder for them to decode words accurately, which slows down their reading fluency and makes it tougher to understand what they're reading. As they build stronger letter recognition and visual discrimination skills, they'll be able to decode words faster and with greater confidence, which opens the door to better comprehension.",
        class_impact: "Right now, this is affecting 15 students in your class (50%).",
        class_impact_emphasis: "15 students in your class (50%)",
        closing:
          "Supporting them with this will help them build the visual discrimination skills they need to decode accurately and read with greater fluency and understanding."
      },
      why_is_it_happening: {
        text: "This often happens when students are still building their visual discrimination skills—some consonant letters look quite similar to each other, which makes them trickier to distinguish at a glance. As students develop stronger visual memory for letter shapes and their corresponding sounds, this pattern typically resolves.",
        language_variation_notes: []
      }
    } as ExplanationResponse;
  }

  /**
   * Generate fallback recommendation payload when LLM is unavailable
   */
  private getFallbackRecommendation(
    classRollup: ClassRollup,
    instructionalRule: InstructionalRulesRef | null,
    focusStudents: FocusStudent[]
  ): RecommendationResponse {
    // Return static fallback recommendation per request (ignores incoming data)
    return {
      class_id: "CVC_DEMO_001",
      error_type_id: "E002",
      error_type_name: "Consonant Substitution",
      routine_title: "UFLI Routine(s): 2+3: Visual and Auditory Drill",
      routine_title_emphasis: "UFLI Routine(s):",
      students_to_focus: [
        { student_id: "S02", student_name: "Aaliyah P.", student_color: "#4ECDC4", student_confusion: "t and d" },
        { student_id: "S07", student_name: "Marcus K.", student_color: "#FCBAD3", student_confusion: "p and b" },
        { student_id: "S13", student_name: "Andre B.", student_color: "#FFA07A", student_confusion: "b and d" },
        { student_id: "S05", student_name: "Darius T.", student_color: "#F38181", student_confusion: "b and d" },
        { student_id: "S10", student_name: "Zara N.", student_color: "#C7CEEA", student_confusion: "t and d" },
        { student_id: "S15", student_name: "Xavier J.", student_color: "#F7DC6F", student_confusion: "p and b" }
      ],
      what_to_do: {
        title:
          "Consider contrasting confusables during your Visual and Auditory Drill routine to help students build stronger mental pictures of look-alike letters and their sounds.",
        title_emphasis: "contrasting confusables",
        how: {
          steps: [
            "Display the two confused letters side-by-side and point out the visual difference. For example: 'The stick is on this side for /b/, on the other side for /d/'",
            "Show the first letter and ask: 'What sound?' → Students respond with the sound. Repeat with the second letter.",
            "Mix the letters rapidly, increasing speed as students gain confidence, and gradually add in additional letters.",
            "Change the order frequently—for example: b, d, d, d, b, d, a, b—to keep students actively thinking.",
            "When students confuse the letters, pause and remind them about the visual difference: 'Wait, that's b, not d. The stick is on this side for /b/.'"
          ]
        }
      },
      look_and_listen_for: [
        "Students should name the sound confidently without hesitation when you show each letter in isolation or in words.",
        "Students should notice and self-correct when they mix up the letters, saying things like 'Wait, that's b, not d' as they build awareness of the visual and sound differences."
      ],
      why_this_works:
        "Contrasting confusables side-by-side with repeated visual and auditory practice strengthens students' mental representations of similar-looking letters, leading to faster, more accurate letter recognition and smoother decoding."
    } as RecommendationResponse;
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
        top1_confusion: classRollup.top1_confusion || "",
        description: (classRollup as any).description ?? "",
        student_names_short: studentNames.slice(0, 2).join(" and ") || "",
        student_names_list: studentNames.slice(0, 3).join(", ") || "",
        skill_domain: (classRollup as any).skill_domain ?? "",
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
    const focusStudents = Array.isArray(relevantStudents)
      ? relevantStudents.slice(0, 6).map((student: any) => ({
          student_id: student?.student_id ?? "",
          student_name: student?.student_name ?? "",
          student_color: student?.student_color ?? "",
          student_confusion: student.top_consonant_confusion ?? ""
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
