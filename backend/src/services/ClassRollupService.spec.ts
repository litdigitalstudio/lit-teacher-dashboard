import { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ClassRollup } from "../models/ClassRollup";
import { ClassRollupService } from "./ClassRollupService";

// Mock the Pool from pg
vi.mock("pg", () => {
  return {
    Pool: vi.fn(() => ({
      query: vi.fn()
    }))
  };
});

describe("ClassRollupService", () => {
  let service: ClassRollupService;
  let pool: Pool;
  let poolQueryMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    poolQueryMock = vi.fn();
    pool = { query: poolQueryMock } as unknown as Pool;
    service = new ClassRollupService();
    Object.defineProperty(service, "pool", {
      get: () => pool
    });
  });

  describe("findPriorityRollupsByClassId", () => {
    it("should return priority rollups for a given class ID", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          top2_confusion: "/t/-/d/",
          top3_confusion: "/p/-/b/",
          representative_examples_json: JSON.stringify([
            { target: "cat", response: "ca" },
            { target: "dog", response: "do" }
          ]),
          voicing: "voiced",
          place: "alveolar",
          manner: "stop",
          phoneme_hotspot: "/t/",
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        },
        {
          id: "rollup-2",
          class_id: "class-123",
          error_type_id: "error-2",
          error_type_name: "Substitution",
          avg_error_pct_class: 18.3,
          students_affected_count: 6,
          students_affected_pct: 30.0,
          top1_confusion: "vowel substitution",
          top2_confusion: "/i/-/e/",
          top3_confusion: "/a/-/o/",
          representative_examples_json: [
            { target: "sit", response: "set" },
            { target: "bit", response: "bet" }
          ],
          voicing: null,
          place: null,
          manner: null,
          phoneme_hotspot: "/ɪ/",
          repeat_count: 3,
          priority_rank: 2,
          is_priority: true,
          timestamp: new Date("2025-10-21T11:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: new Date("2025-10-21T11:00:00Z"),
          updated_at: new Date("2025-10-21T13:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findPriorityRollupsByClassId(classId);

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        id: "rollup-1",
        class_id: "class-123",
        error_type_id: "error-1",
        error_type_name: "Deletion",
        avg_error_pct_class: 25.5,
        students_affected_count: 8,
        students_affected_pct: 40.0,
        top1_confusion: "final consonant deletion",
        top2_confusion: "/t/-/d/",
        top3_confusion: "/p/-/b/",
        representative_examples_json: [
          { target: "cat", response: "ca" },
          { target: "dog", response: "do" }
        ],
        voicing: "voiced",
        place: "alveolar",
        manner: "stop",
        phoneme_hotspot: "/t/",
        repeat_count: 5,
        priority_rank: 1,
        is_priority: true,
        timestamp: "2025-10-21T10:00:00.000Z",
        performance_group: "below_grade_level",
        date_range: "week1",
        created_at: "2025-10-21T10:00:00.000Z",
        updated_at: "2025-10-21T12:00:00.000Z"
      });
      expect(result[1]).toEqual({
        id: "rollup-2",
        class_id: "class-123",
        error_type_id: "error-2",
        error_type_name: "Substitution",
        avg_error_pct_class: 18.3,
        students_affected_count: 6,
        students_affected_pct: 30.0,
        top1_confusion: "vowel substitution",
        top2_confusion: "/i/-/e/",
        top3_confusion: "/a/-/o/",
        representative_examples_json: [
          { target: "sit", response: "set" },
          { target: "bit", response: "bet" }
        ],
        voicing: null,
        place: null,
        manner: null,
        phoneme_hotspot: "/ɪ/",
        repeat_count: 3,
        priority_rank: 2,
        is_priority: true,
        timestamp: "2025-10-21T11:00:00.000Z",
        performance_group: "below_grade_level",
        date_range: "week1",
        created_at: "2025-10-21T11:00:00.000Z",
        updated_at: "2025-10-21T13:00:00.000Z"
      });

      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.is_priority = true 
      ORDER BY cr.priority_rank LIMIT 3
    `,
        [classId]
      );
    });

    it("should return an empty array when no priority rollups found for class ID", async () => {
      const classId = "nonexistent-class";
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findPriorityRollupsByClassId(classId);

      expect(result).toEqual([]);
      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.is_priority = true 
      ORDER BY cr.priority_rank LIMIT 3
    `,
        [classId]
      );
    });

    it("should handle database errors", async () => {
      const classId = "class-123";
      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.findPriorityRollupsByClassId(classId)).rejects.toThrow("Database connection failed");
    });

    it("should handle rows with null date fields", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          representative_examples_json: JSON.stringify([{ target: "cat", response: "ca" }]),
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: null,
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: null,
          updated_at: null
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findPriorityRollupsByClassId(classId);

      expect(result).toHaveLength(1);
      expect(result[0].timestamp).toBeNull();
      expect(result[0].created_at).toBeNull();
      expect(result[0].updated_at).toBeNull();
    });

    it("should handle rows with string date fields without toISOString method", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          representative_examples_json: JSON.stringify([{ target: "cat", response: "ca" }]),
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: "2025-10-21T10:00:00Z",
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: "2025-10-21T10:00:00Z",
          updated_at: "2025-10-21T12:00:00Z"
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findPriorityRollupsByClassId(classId);

      expect(result).toHaveLength(1);
      expect(result[0].timestamp).toBe("2025-10-21T10:00:00Z");
      expect(result[0].created_at).toBe("2025-10-21T10:00:00Z");
      expect(result[0].updated_at).toBe("2025-10-21T12:00:00Z");
    });
  });

  describe("findByClassIdAndErrorTypeId", () => {
    it("should return rollup for a given class ID and error type ID", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          top2_confusion: "/t/-/d/",
          top3_confusion: "/p/-/b/",
          representative_examples_json: JSON.stringify([
            { target: "cat", response: "ca" },
            { target: "dog", response: "do" }
          ]),
          voicing: "voiced",
          place: "alveolar",
          manner: "stop",
          phoneme_hotspot: "/t/",
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findByClassIdAndErrorTypeId(classId, errorTypeId);

      expect(result).toEqual({
        id: "rollup-1",
        class_id: "class-123",
        error_type_id: "error-1",
        error_type_name: "Deletion",
        avg_error_pct_class: 25.5,
        students_affected_count: 8,
        students_affected_pct: 40.0,
        top1_confusion: "final consonant deletion",
        top2_confusion: "/t/-/d/",
        top3_confusion: "/p/-/b/",
        representative_examples_json: [
          { target: "cat", response: "ca" },
          { target: "dog", response: "do" }
        ],
        voicing: "voiced",
        place: "alveolar",
        manner: "stop",
        phoneme_hotspot: "/t/",
        repeat_count: 5,
        priority_rank: 1,
        is_priority: true,
        timestamp: "2025-10-21T10:00:00.000Z",
        performance_group: "below_grade_level",
        date_range: "week1",
        created_at: "2025-10-21T10:00:00.000Z",
        updated_at: "2025-10-21T12:00:00.000Z"
      });

      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.error_type_id = $2 LIMIT 1
    `,
        [classId, errorTypeId]
      );
    });

    it("should return undefined when no rollup found for class ID and error type ID", async () => {
      const classId = "nonexistent-class";
      const errorTypeId = "nonexistent-error";
      poolQueryMock.mockResolvedValue({ rows: [] });

      const result = await service.findByClassIdAndErrorTypeId(classId, errorTypeId);

      expect(result).toBeUndefined();
      expect(poolQueryMock).toHaveBeenCalledWith(
        `
      SELECT cr.*, etr.error_type_name 
      FROM lit.class_rollup cr 
      LEFT JOIN lit.error_type_ref etr ON cr.error_type_id = etr.error_type_id 
      WHERE cr.class_id = $1 AND cr.error_type_id = $2 LIMIT 1
    `,
        [classId, errorTypeId]
      );
    });

    it("should handle database errors", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      poolQueryMock.mockRejectedValue(new Error("Database connection failed"));

      await expect(service.findByClassIdAndErrorTypeId(classId, errorTypeId)).rejects.toThrow("Database connection failed");
    });

    it("should handle representative_examples_json as already parsed object", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          representative_examples_json: [
            { target: "cat", response: "ca" },
            { target: "dog", response: "do" }
          ],
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findByClassIdAndErrorTypeId(classId, errorTypeId);

      expect(result.representative_examples_json).toEqual([
        { target: "cat", response: "ca" },
        { target: "dog", response: "do" }
      ]);
    });

    it("should handle empty representative_examples_json string", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          representative_examples_json: "[]",
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findByClassIdAndErrorTypeId(classId, errorTypeId);

      expect(result.representative_examples_json).toEqual([]);
    });

    it("should handle invalid JSON in representative_examples_json", async () => {
      const classId = "class-123";
      const errorTypeId = "error-1";
      const mockRows = [
        {
          id: "rollup-1",
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: "25.5",
          students_affected_count: 8,
          students_affected_pct: "40.0",
          top1_confusion: "final consonant deletion",
          representative_examples_json: "invalid json",
          skill_domain: "phonemic",
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          created_at: new Date("2025-10-21T10:00:00Z"),
          updated_at: new Date("2025-10-21T12:00:00Z")
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      await expect(service.findByClassIdAndErrorTypeId(classId, errorTypeId)).rejects.toThrow();
    });
  });

  describe("mapRowToClassRollup (via public methods)", () => {
    it("should handle all optional fields as undefined", async () => {
      const classId = "class-123";
      const mockRows = [
        {
          id: undefined,
          class_id: "class-123",
          error_type_id: "error-1",
          error_type_name: "Deletion",
          avg_error_pct_class: 25.5,
          students_affected_count: 8,
          students_affected_pct: 40.0,
          top1_confusion: "final consonant deletion",
          representative_examples_json: "[]",
          voicing: undefined,
          place: undefined,
          manner: undefined,
          phoneme_hotspot: undefined,
          repeat_count: 5,
          priority_rank: 1,
          is_priority: true,
          timestamp: new Date("2025-10-21T10:00:00Z"),
          performance_group: "below_grade_level",
          date_range: "week1",
          created_at: undefined,
          updated_at: undefined
        }
      ];

      poolQueryMock.mockResolvedValue({ rows: mockRows });

      const result = await service.findPriorityRollupsByClassId(classId);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBeUndefined();
      expect(result[0].voicing).toBeUndefined();
      expect(result[0].place).toBeUndefined();
      expect(result[0].manner).toBeUndefined();
      expect(result[0].phoneme_hotspot).toBeUndefined();
      expect(result[0].created_at).toBeUndefined();
      expect(result[0].updated_at).toBeUndefined();
    });
  });
});
