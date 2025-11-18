import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrHappening from "./InsightErrHappening";

describe("InsightErrHappening", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <InsightErrHappening loading={false} bullets={["Sample bullet point 1", "Sample bullet point 2", "Sample bullet point 3"]} />
    );
    expect(container).toBeTruthy();
  });
});
