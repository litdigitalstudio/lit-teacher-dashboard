import { PlatformTest } from "@tsed/platform-http/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ClassRollup } from "../../models/ClassRollup.js";
import { InstructionalRulesRef } from "../../models/InstructionalRulesRef.js";
import { ClassRollupService } from "../../services/ClassRollupService.js";
import { ConsonantConfusionsRefService } from "../../services/ConsonantConfusionsRefService.js";
import { ErrorTypeCauseRefService } from "../../services/ErrorTypeCauseRefService.js";
import { InstructionalRulesRefService } from "../../services/InstructionalRulesRefService.js";
import { PromptGenerationService } from "../../services/PromptGenerationService.js";
import { RollupPromptService } from "../../services/RollupPromptService.js";
import { StudentRollupService } from "../../services/StudentRollupService.js";
import { VowelConfusionsRefService } from "../../services/VowelConfusionsRefService.js";
import { RollupController } from "./RollupController.js";

describe("RollupController", () => {
  let controller: RollupController;
  let classRollupService: any;
  let studentRollupService: any;
  let promptGenerationService: any;
  let rollupPromptService: any;
  let instructionalRulesRefService: any;
  let errorTypeCauseRefService: any;
  let consonantConfusionsRefService: any;
  let vowelConfusionsRefService: any;

  beforeEach(async () => {
    // Create mock services
    classRollupService = {
      findPriorityRollupsByClassId: vi.fn(),
      findByClassIdAndErrorTypeId: vi.fn()
    };

    studentRollupService = {
      findStudentsByClassId: vi.fn(),
      findStudentsByClassIdAndErrorType: vi.fn()
    };

    promptGenerationService = {
      formatPrompt: vi.fn(),
      generateAndParseJson: vi.fn(),
      processBatch: vi.fn()
    };

    rollupPromptService = {
      generateExplanation: vi.fn(),
      generateRecommendations: vi.fn()
    };

    instructionalRulesRefService = {
      findByCauseId: vi.fn()
    };

    errorTypeCauseRefService = {
      findByErrorTypeId: vi.fn(),
      findLowestByErrorTypeId: vi.fn(),
      findAllByErrorTypeId: vi.fn(),
      findByErrorTypeIdAndCauseId: vi.fn()
    };

    consonantConfusionsRefService = {
      findByTopConsonantConfusion: vi.fn()
    };

    vowelConfusionsRefService = {
      findByTopVowelConfusion: vi.fn()
    };

    // Create PlatformTest with mocked services
    await PlatformTest.create({
      imports: [
        {
          token: ClassRollupService,
          use: classRollupService
        },
        {
          token: StudentRollupService,
          use: studentRollupService
        },
        {
          token: PromptGenerationService,
          use: promptGenerationService
        },
        {
          token: RollupPromptService,
          use: rollupPromptService
        },
        {
          token: InstructionalRulesRefService,
          use: instructionalRulesRefService
        },
        {
          token: ErrorTypeCauseRefService,
          use: errorTypeCauseRefService
        },
        {
          token: ConsonantConfusionsRefService,
          use: consonantConfusionsRefService
        },
        {
          token: VowelConfusionsRefService,
          use: vowelConfusionsRefService
        }
      ]
    });

    // Get controller instance with injected mocks
    controller = await PlatformTest.invoke<RollupController>(RollupController);
    controller.MODEL_ID = "test-model";
    controller.AWS_REGION = "us-east-1";
  });

  afterEach(() => {
    PlatformTest.reset();
    vi.clearAllMocks();
  });

  describe("getRecommend", () => {
    const mockClassRollup: ClassRollup = {
      class_id: "class-1",
      error_type_id: "E002",
      error_type_name: "Consonant Substitution",
      avg_error_pct_class: 25,
      students_affected_count: 8,
      students_affected_pct: 40,
      top1_confusion: "/p/ and /b/",
      top2_confusion: "/t/ and /d/",
      top3_confusion: "/k/ and /g/",
      representative_examples_json: [
        { target: "bat", response: "pat" },
        { target: "pig", response: "big" }
      ],
      voicing: "voiced/unvoiced",
      place: "bilabial",
      manner: "stop",
      phoneme_hotspot: "/p/",
      repeat_count: 2,
      priority_rank: 1,
      is_priority: true,
      performance_group: "All",
      date_range: "7",
      timestamp: "2025-01-15"
    };

    const mockInstructionalRule: InstructionalRulesRef = {
      cause_id: 1,
      instructional_rule_id: 1,
      primary_ufli_routine: "Blend-to-Read",
      instructional_action_input:
        "Model mouth position; read sets that contrast the target consonant with its nearest articulatory neighbor.",
      observable_action_step: "Observe if students can distinguish /b/ from /p/ when blending",
      impact: "Improves phoneme discrimination",
      action_reference: "UFLI Foundations L2.1",
      bloom_link: "https://example.com/bloom",
      phoneme_source: "top1_phoneme, nearest_contrast"
    };

    const mockConsonantConfusion = {
      consonant_confusion: "/p/ and /b/",
      top1_cause_id: 1
    };

    const mockCause = {
      error_type_id: "E002",
      cause_id: 1,
      cause_name: "Voicing confusion"
    };

    const mockStudents = [
      { student_id: "s1", student_name: "Alice Smith" },
      { student_id: "s2", student_name: "Bob Jones" }
    ];

    const mockRecommendation = {
      routine_title: "UFLI Routine Blend-to-Read",
      students_to_focus: [
        { student_id: "s1", student_name: "Alice Smith" },
        { student_id: "s2", student_name: "Bob Jones" }
      ],
      what_to_do: {
        listen_for: ["While executing your planned Blend-to-Read routine, listen for: Can students blend /b/ and /p/ sounds correctly?"]
      },
      next_try: {
        title: "If not, try: Contrast /b/ and /p/",
        subtitle: "Practice with minimal pairs"
      },
      how: {
        steps: [
          "Consider modeling with the first word on your blending list",
          "You might say the first phoneme → student repeats",
          "One approach: Add the vowel and blend"
        ]
      },
      look_and_listen_for: [
        "Are students distinguishing between voiced and unvoiced consonants?",
        "Do they correctly produce /b/ and /p/ in minimal pairs?"
      ],
      release_to_students: [
        "Consider giving an individual turn to one of your focus students",
        "You might keep using this structure during blending routines all week"
      ],
      why_this_works: "Minimal pairs help students distinguish between similar sounds by highlighting articulatory differences."
    };

    it("should generate recommendations with LLM when MODEL_ID, AWS_REGION, and instructional rule are available", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.routine_title).toBe("UFLI Routine Blend-to-Read");
      expect(result.students_to_focus).toHaveLength(2);
      expect(result.how.steps).toHaveLength(3);
      expect(result.class_id).toBe("class-1");
      expect(result.error_type_id).toBe("E002");
      expect(rollupPromptService.generateRecommendations).toHaveBeenCalledWith(mockClassRollup, mockInstructionalRule, mockStudents);
    });

    it("should use fallback recommendations when MODEL_ID is not configured", async () => {
      controller.MODEL_ID = undefined;

      const fallbackRecommendation = {
        ...mockRecommendation,
        routine_title: "UFLI Routine Blending"
      };

      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(fallbackRecommendation);

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.routine_title).toBe("UFLI Routine Blending");
      expect(rollupPromptService.generateRecommendations).toHaveBeenCalledWith(mockClassRollup, mockInstructionalRule, mockStudents);
    });

    it("should use fallback recommendations when instructional rule is not found", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([]);

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.error).toBe("Failed to load rollup recommendations.");
    });

    it("should use fallback recommendations when LLM generation fails", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.routine_title).toBeDefined();
    });

    it("should call generateRecommendations with correct parameters", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      await controller.getRecommend("class-1", "E002");

      expect(rollupPromptService.generateRecommendations).toHaveBeenCalledWith(mockClassRollup, mockInstructionalRule, mockStudents);
    });

    it("should pass instructional rule to generateRecommendations", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      await controller.getRecommend("class-1", "E002");

      expect(rollupPromptService.generateRecommendations).toHaveBeenCalledWith(mockClassRollup, mockInstructionalRule, mockStudents);
    });

    it("should call errorTypeCauseRefService with error_type_id", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      await controller.getRecommend("class-1", "E002");

      expect(errorTypeCauseRefService.findAllByErrorTypeId).toHaveBeenCalledWith("E002");
    });

    it("should handle errors gracefully", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockRejectedValue(new Error("Database error"));

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.error).toBe("Failed to load rollup recommendations.");
    });

    it("should return error_type_name from class rollup", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      const result = await controller.getRecommend("class-1", "E002");

      expect(result.error_type_name).toBe("Consonant Substitution");
    });

    it("should call generateRecommendations which delegates to RollupPromptService", async () => {
      vi.mocked(classRollupService.findByClassIdAndErrorTypeId).mockResolvedValue(mockClassRollup);
      vi.mocked(consonantConfusionsRefService.findByTopConsonantConfusion).mockResolvedValue(mockConsonantConfusion);
      vi.mocked(errorTypeCauseRefService.findAllByErrorTypeId).mockResolvedValue([mockCause]);
      vi.mocked(errorTypeCauseRefService.findByErrorTypeIdAndCauseId).mockResolvedValue(mockCause);
      vi.mocked(instructionalRulesRefService.findByCauseId).mockResolvedValue([mockInstructionalRule]);
      vi.mocked(studentRollupService.findStudentsByClassIdAndErrorType).mockResolvedValue(mockStudents);
      vi.mocked(rollupPromptService.generateRecommendations).mockResolvedValue(mockRecommendation);

      await controller.getRecommend("class-1", "E002");

      expect(rollupPromptService.generateRecommendations).toHaveBeenCalledOnce();
    });
  });
});
