import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrRecommend from "./InsightErrRecommend";

describe("InsightErrRecommend", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <InsightErrRecommend
        loading={false}
        routine_title="Sample Routine"
        students_to_focus={[]}
        what_to_do={{ planned_routine: "Sample planned routine", listen_for: ["Sample listening instruction"] }}
        next_try={{ title: "Sample Title", subtitle: "Sample Subtitle" }}
        how={{ steps: ["Step 1", "Step 2"] }}
        look_and_listen_for={["Look for this", "Listen for that"]}
        release_to_students={["Release instruction 1", "Release instruction 2"]}
        why_this_works="Sample explanation of why this works"
      />
    );
    expect(container).toBeTruthy();
  });
});
