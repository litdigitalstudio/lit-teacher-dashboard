import { render } from "@testing-library/react";
import RosterFilters from "./RosterFilters";
import type { FilterState } from "./RosterFilters";
import { describe, it, expect, vi } from "vitest";

describe("RosterFilters", () => {
  it("renders without crashing", () => {
    const mockFilters: FilterState = {
      module: "",
      dailyCompletion: "",
      errorTrend: "",
      gender: "",
      ethnicity: "",
      mllStatus: "",
      exceptionalLearnerStatus: ""
    };

    const mockOnFilterChange = vi.fn();
    const mockOnClearFilters = vi.fn();

    const { container } = render(
      <RosterFilters
        students={[
          {
            id: "1",
            first_name: "John",
            last_name: "Doe",
            color: "#FF5733",
            module: {
              name: "Module 1",
              module_number: 1,
              progress_pct: 50
            },
            daily_lesson_completion: {
              score: 80,
              at_risk: false,
              off_track: false,
              on_track: true
            },
            top_err_trend: {
              text: "Spelling mistakes",
              is_top_trend: true
            }
          }
        ]}
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        onClearFilters={mockOnClearFilters}
      />
    );
    expect(container).toBeTruthy();
  });
});
