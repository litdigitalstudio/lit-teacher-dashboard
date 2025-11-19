import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrRecommend from "./InsightErrRecommend";
import { MemoryRouter } from "react-router-dom";

describe("InsightErrRecommend", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <InsightErrRecommend
          loading={false}
          routine_title="Sample Routine"
          routine_title_emphasis="Routine"
          students_to_focus={[]}
          what_to_do={{ title: "Sample planned routine", title_emphasis: "Sample", how: { steps: ["Sample listening instruction"] } }}
          how={{ steps: ["Step 1", "Step 2"] }}
          look_and_listen_for={["Look for this", "Listen for that"]}
          why_this_works="Sample explanation of why this works"
        />
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
