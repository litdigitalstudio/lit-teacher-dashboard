import { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { RulesMap } from "../models/RulesMap";
import { RulesMapService } from "./RulesMapService";

// Mock the Pool from pg
vi.mock("pg", () => {
  return {
    Pool: vi.fn(() => ({
      query: vi.fn()
    }))
  };
});

describe("RulesMapService", () => {
  let service: RulesMapService;
  let pool: Pool;
  let poolQueryMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    poolQueryMock = vi.fn();
    pool = { query: poolQueryMock } as unknown as Pool;
    service = new RulesMapService();
    Object.defineProperty(service, "pool", {
      get: () => pool
    });
  });

  describe("listAllRules", () => {
    it("should return all rules", async () => {
      const mockRows: RulesMap[] = [
        {
          rulemap_id: "1",
          derived_error_pattern: "pattern1",
          block: "block1",
          instructional_action: "action1",
          prompt_text: "prompt1",
          instructional_reference_org: "org1",
          instructional_reference: "ref1",
          grouping_recommendation: "group1",
          follow_up_activity: "activity1",
          priority: 1,
          cooldown_time: 10,
          cooldown_unit: "min"
        }
      ];
      poolQueryMock.mockResolvedValue({ rows: mockRows });
      const result = await service.listAllRules();
      expect(result).toEqual(mockRows);
      expect(poolQueryMock).toHaveBeenCalledWith("SELECT * FROM lit.rules_map");
    });
  });

  describe("findRuleById", () => {
    it("should return a rule by id", async () => {
      const mockRow: RulesMap = {
        rulemap_id: "1",
        derived_error_pattern: "pattern1",
        block: "block1",
        instructional_action: "action1",
        prompt_text: "prompt1",
        instructional_reference_org: "org1",
        instructional_reference: "ref1",
        grouping_recommendation: "group1",
        follow_up_activity: "activity1",
        priority: 1,
        cooldown_time: 10,
        cooldown_unit: "min"
      };
      poolQueryMock.mockResolvedValue({ rows: [mockRow] });
      const result = await service.findRuleById("1");
      expect(result).toEqual(mockRow);
      expect(poolQueryMock).toHaveBeenCalledWith("SELECT * FROM lit.rules_map WHERE rulemap_id = $1", ["1"]);
    });

    it("should return null if rule not found", async () => {
      poolQueryMock.mockResolvedValue({ rows: [] });
      const result = await service.findRuleById("not-found-id");
      expect(result).toBeNull();
    });
  });

  describe("createRule", () => {
    it("should create and return a rule", async () => {
      const rule: Partial<RulesMap> = {
        rulemap_id: "2",
        derived_error_pattern: "pattern2",
        block: "block2",
        instructional_action: "action2",
        prompt_text: "prompt2",
        instructional_reference_org: "org2",
        instructional_reference: "ref2",
        grouping_recommendation: "group2",
        follow_up_activity: "activity2",
        priority: 2,
        cooldown_time: 20,
        cooldown_unit: "hr"
      };
      const mockRow: RulesMap = rule as RulesMap;
      poolQueryMock.mockResolvedValue({ rows: [mockRow] });
      const result = await service.createRule(rule);
      expect(result).toEqual(mockRow);
      expect(poolQueryMock).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO lit.rules_map"), [
        rule.rulemap_id,
        rule.derived_error_pattern,
        rule.block,
        rule.instructional_action,
        rule.prompt_text,
        rule.instructional_reference_org,
        rule.instructional_reference,
        rule.grouping_recommendation,
        rule.follow_up_activity,
        rule.priority,
        rule.cooldown_time,
        rule.cooldown_unit
      ]);
    });
  });
});
