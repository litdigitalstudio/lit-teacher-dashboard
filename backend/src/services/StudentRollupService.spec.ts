import { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { StudentRollup } from "../models/StudentRollup";
import { StudentRollupService } from "./StudentRollupService";

// Mock the Pool from pg
vi.mock("pg", () => {
  return {
    Pool: vi.fn(() => ({
      query: vi.fn()
    }))
  };
});

describe("StudentRollupService", () => {
  let service: StudentRollupService;
  let pool: Pool;
  let poolQueryMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    poolQueryMock = vi.fn();
    pool = { query: poolQueryMock } as unknown as Pool;
    service = new StudentRollupService();
    Object.defineProperty(service, "pool", {
      get: () => pool
    });
  });

  describe("findStudentsByClassId", () => {
    it("should return students for a given class ID", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          student_id: "student-1",
          date_range_start: "2025-10-01",
          date_range_end: "2025-10-07",
          performance_group: "below_grade_level",
          student_name: "John Doe",
          sessions_completed_count: 5,
          attempts_total_count: 120,
          words_attempted_count: 80,
          phonemes_attempted_count: 240,
          words_error_count: 12,
          phoneme_error_count: 28,
          word_accuracy_pct: 85.5,
          phoneme_accuracy_pct: 88.2,
          initial_deletion_pct: 10.0,
          final_deletion_pct: 12.5,
          stop_deletion_pct: 8.0,
          short_vowel_substitution_pct: 5.0,
          consonant_substitution_pct: 8.5,
          insertion_pct: 4.5,
          top_deletion_pattern: "final",
          top_vowel_confusion: "a/e",
          top_consonant_confusion: "b/p",
          top1_error_type: "deletion",
          top1_pct: 25.5,
          top2_error_type: "substitution",
          top2_pct: 20.1,
          top3_error_type: "insertion",
          top3_pct: 15.8,
          date_range: "week1",
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        },
        {
          id: "rollup-2",
          class_id: "class-123",
          student_id: "student-2",
          date_range_start: "2025-10-01",
          date_range_end: "2025-10-07",
          performance_group: "at_grade_level",
          student_name: "Jane Smith",
          sessions_completed_count: 6,
          attempts_total_count: 140,
          words_attempted_count: 95,
          phonemes_attempted_count: 285,
          words_error_count: 8,
          phoneme_error_count: 16,
          word_accuracy_pct: 92.1,
          phoneme_accuracy_pct: 94.5,
          initial_deletion_pct: 5.5,
          final_deletion_pct: 7.0,
          stop_deletion_pct: 4.0,
          short_vowel_substitution_pct: 3.2,
          consonant_substitution_pct: 4.8,
          insertion_pct: 2.8,
          top_deletion_pattern: "initial",
          top_vowel_confusion: "i/e",
          top_consonant_confusion: "d/t",
          top1_error_type: "substitution",
          top1_pct: 15.2,
          top2_error_type: "deletion",
          top2_pct: 12.3,
          top3_error_type: "insertion",
          top3_pct: 8.1,
          date_range: "week1",
          created_at: new Date("2025-10-21T11:00:00Z"),
          updated_at: new Date("2025-10-21T13:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findStudentsByClassId(classId);

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        ...mockRows[0],
        created_at: "2025-10-21T10:00:00.000Z",
        updated_at: "2025-10-21T12:00:00.000Z"
      });
      expect(result[1]).toEqual({
        ...mockRows[1],
        created_at: "2025-10-21T11:00:00.000Z",
        updated_at: "2025-10-21T13:00:00.000Z"
      });

      expect(poolQueryMock).toHaveBeenCalledWith("SELECT * FROM lit.student_rollup WHERE class_id = $1 ORDER BY student_name", [classId]);
    });

    it("should return an empty array when no students found for class ID", async () => {
      const classId = "nonexistent-class";
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findStudentsByClassId(classId);

      expect(result).toEqual([]);
      expect(poolQueryMock).toHaveBeenCalledWith("SELECT * FROM lit.student_rollup WHERE class_id = $1 ORDER BY student_name", [classId]);
    });

    it("should handle database errors", async () => {
      const classId = "class-123";
      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.findStudentsByClassId(classId)).rejects.toThrow("Database connection failed");
    });

    it("should handle rows with null date fields", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          student_id: "student-1",
          date_range_start: "2025-10-01",
          date_range_end: "2025-10-07",
          performance_group: "below_grade_level",
          student_name: "John Doe",
          sessions_completed_count: 5,
          attempts_total_count: 120,
          words_attempted_count: 80,
          phonemes_attempted_count: 240,
          words_error_count: 12,
          phoneme_error_count: 28,
          word_accuracy_pct: 85.5,
          phoneme_accuracy_pct: 88.2,
          initial_deletion_pct: 10.0,
          final_deletion_pct: 12.5,
          short_vowel_substitution_pct: 5.0,
          consonant_substitution_pct: 8.5,
          insertion_pct: 4.5,
          top1_error_type: "deletion",
          top1_pct: 25.5,
          top2_error_type: "substitution",
          top2_pct: 20.1,
          top3_error_type: "insertion",
          top3_pct: 15.8,
          date_range: "week1",
          created_at: null,
          updated_at: null
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findStudentsByClassId(classId);

      expect(result).toHaveLength(1);
      expect(result[0].created_at).toBeNull();
      expect(result[0].updated_at).toBeNull();
    });
  });

  describe("findStudentsByClassIdAndErrorType", () => {
    it("should return students filtered by class ID and error type", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          student_id: "student-1",
          date_range_start: "2025-10-01",
          date_range_end: "2025-10-07",
          performance_group: "below_grade_level",
          student_name: "Alice Johnson",
          sessions_completed_count: 4,
          attempts_total_count: 100,
          words_attempted_count: 75,
          phonemes_attempted_count: 225,
          words_error_count: 15,
          phoneme_error_count: 34,
          word_accuracy_pct: 80.0,
          phoneme_accuracy_pct: 85.0,
          initial_deletion_pct: 15.0,
          final_deletion_pct: 18.0,
          short_vowel_substitution_pct: 8.0,
          consonant_substitution_pct: 12.0,
          insertion_pct: 6.5,
          top1_error_type: "deletion",
          top1_pct: 30.0,
          top2_error_type: "substitution",
          top2_pct: 25.0,
          top3_error_type: "insertion",
          top3_pct: 20.0,
          date_range: "week1",
          created_at: new Date("2025-10-21T09:00:00Z"),
          updated_at: new Date("2025-10-21T14:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findStudentsByClassIdAndErrorType(classId, errorTypeId);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        ...mockRows[0],
        created_at: "2025-10-21T09:00:00.000Z",
        updated_at: "2025-10-21T14:00:00.000Z"
      });

      expect(poolQueryMock).toHaveBeenCalledWith(
        "SELECT * FROM lit.student_rollup WHERE class_id = $1 AND top1_error_type_id = $2 ORDER BY top1_count desc",
        [classId, errorTypeId]
      );
    });

    it("should return an empty array when no students match class ID and error type", async () => {
      const classId = "class-123";
      const errorTypeId = "nonexistent-error";
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findStudentsByClassIdAndErrorType(classId, errorTypeId);

      expect(result).toEqual([]);
      expect(poolQueryMock).toHaveBeenCalledWith(
        "SELECT * FROM lit.student_rollup WHERE class_id = $1 AND top1_error_type_id = $2 ORDER BY top1_count desc",
        [classId, errorTypeId]
      );
    });

    it("should handle database errors", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      poolQueryMock.mockRejectedValue(new Error("Query execution failed"));

      await expect(service.findStudentsByClassIdAndErrorType(classId, errorTypeId)).rejects.toThrow("Query execution failed");
    });

    it("should handle special characters in parameters", async () => {
      const classId = "class-with-'quotes";
      const errorTypeId = 'error-with-"double-quotes';
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findStudentsByClassIdAndErrorType(classId, errorTypeId);

      expect(result).toEqual([]);
      expect(poolQueryMock).toHaveBeenCalledWith(
        "SELECT * FROM lit.student_rollup WHERE class_id = $1 AND top1_error_type_id = $2 ORDER BY top1_count desc",
        [classId, errorTypeId]
      );
    });
  });

  describe("mapRowToStudentRollup", () => {
    it("should convert Date objects to ISO strings", () => {
      const mockRow = {
        id: "rollup-1",
        class_id: "class-123",
        student_id: "student-1",
        date_range_start: "2025-10-01",
        date_range_end: "2025-10-07",
        performance_group: "at_grade_level",
        student_name: "Test Student",
        sessions_completed_count: 5,
        attempts_total_count: 120,
        words_attempted_count: 80,
        phonemes_attempted_count: 240,
        words_error_count: 8,
        phoneme_error_count: 19,
        word_accuracy_pct: 90.0,
        phoneme_accuracy_pct: 92.0,
        initial_deletion_pct: 5.0,
        final_deletion_pct: 6.0,
        short_vowel_substitution_pct: 2.0,
        consonant_substitution_pct: 3.0,
        insertion_pct: 2.5,
        top1_error_type: "deletion",
        top1_pct: 20.0,
        top2_error_type: "substitution",
        top2_pct: 15.0,
        top3_error_type: "insertion",
        top3_pct: 10.0,
        date_range: "week1",
        created_at: new Date("2025-10-21T10:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      // Access the private method through the service instance
      const result = (service as any).mapRowToStudentRollup(mockRow);

      expect(result.created_at).toBe("2025-10-21T10:00:00.000Z");
      expect(result.updated_at).toBe("2025-10-21T12:00:00.000Z");
      expect(result.id).toBe("rollup-1");
      expect(result.student_name).toBe("Test Student");
    });

    it("should handle null date fields", () => {
      const mockRow = {
        id: "rollup-1",
        class_id: "class-123",
        student_id: "student-1",
        date_range_start: "2025-10-01",
        date_range_end: "2025-10-07",
        performance_group: "at_grade_level",
        student_name: "Test Student",
        sessions_completed_count: 5,
        attempts_total_count: 120,
        words_attempted_count: 80,
        phonemes_attempted_count: 240,
        words_error_count: 8,
        phoneme_error_count: 19,
        word_accuracy_pct: 90.0,
        phoneme_accuracy_pct: 92.0,
        initial_deletion_pct: 5.0,
        final_deletion_pct: 6.0,
        short_vowel_substitution_pct: 2.0,
        consonant_substitution_pct: 3.0,
        insertion_pct: 2.5,
        top1_error_type: "deletion",
        top1_pct: 20.0,
        top2_error_type: "substitution",
        top2_pct: 15.0,
        top3_error_type: "insertion",
        top3_pct: 10.0,
        date_range: "week1",
        created_at: null,
        updated_at: null
      };

      const result = (service as any).mapRowToStudentRollup(mockRow);

      expect(result.created_at).toBeNull();
      expect(result.updated_at).toBeNull();
    });

    it("should handle string date fields", () => {
      const mockRow = {
        id: "rollup-1",
        class_id: "class-123",
        student_id: "student-1",
        date_range_start: "2025-10-01",
        date_range_end: "2025-10-07",
        performance_group: "at_grade_level",
        student_name: "Test Student",
        sessions_completed_count: 5,
        attempts_total_count: 120,
        words_attempted_count: 80,
        phonemes_attempted_count: 240,
        words_error_count: 8,
        phoneme_error_count: 19,
        word_accuracy_pct: 90.0,
        phoneme_accuracy_pct: 92.0,
        initial_deletion_pct: 5.0,
        final_deletion_pct: 6.0,
        short_vowel_substitution_pct: 2.0,
        consonant_substitution_pct: 3.0,
        insertion_pct: 2.5,
        top1_error_type: "deletion",
        top1_pct: 20.0,
        top2_error_type: "substitution",
        top2_pct: 15.0,
        top3_error_type: "insertion",
        top3_pct: 10.0,
        date_range: "week1",
        created_at: "2025-10-21T10:00:00Z",
        updated_at: "2025-10-21T12:00:00Z"
      };

      const result = (service as any).mapRowToStudentRollup(mockRow);

      expect(result.created_at).toBe("2025-10-21T10:00:00Z");
      expect(result.updated_at).toBe("2025-10-21T12:00:00Z");
    });

    it("should preserve all other properties", () => {
      const mockRow = {
        id: "rollup-1",
        class_id: "class-123",
        student_id: "student-1",
        date_range_start: "2025-10-01",
        date_range_end: "2025-10-07",
        performance_group: "at_grade_level",
        student_name: "Test Student",
        sessions_completed_count: 5,
        attempts_total_count: 120,
        words_attempted_count: 80,
        phonemes_attempted_count: 240,
        words_error_count: 8,
        phoneme_error_count: 19,
        word_accuracy_pct: 90.0,
        phoneme_accuracy_pct: 92.0,
        initial_deletion_pct: 5.0,
        final_deletion_pct: 6.0,
        short_vowel_substitution_pct: 2.0,
        consonant_substitution_pct: 3.0,
        insertion_pct: 2.5,
        top_deletion_pattern: "final",
        top_vowel_confusion: "a/e",
        top_consonant_confusion: "b/p",
        top1_error_type: "deletion",
        top1_pct: 20.0,
        top2_error_type: "substitution",
        top2_pct: 15.0,
        top3_error_type: "insertion",
        top3_pct: 10.0,
        date_range: "week1",
        created_at: new Date("2025-10-21T10:00:00Z"),
        updated_at: new Date("2025-10-21T12:00:00Z")
      };

      const result = (service as any).mapRowToStudentRollup(mockRow);

      expect(result.id).toBe("rollup-1");
      expect(result.class_id).toBe("class-123");
      expect(result.student_id).toBe("student-1");
      expect(result.student_name).toBe("Test Student");
      expect(result.performance_group).toBe("at_grade_level");
      expect(result.word_accuracy_pct).toBe(90.0);
      expect(result.phoneme_accuracy_pct).toBe(92.0);
      expect(result.top_deletion_pattern).toBe("final");
      expect(result.top_vowel_confusion).toBe("a/e");
      expect(result.top_consonant_confusion).toBe("b/p");
    });
  });
});
