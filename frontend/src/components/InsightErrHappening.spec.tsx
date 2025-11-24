import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrHappening from "./InsightErrHappening";

describe("InsightErrHappening", () => {
  it("renders without crashing", () => {
    const { container } = render(<InsightErrHappening loading={false} text={"Sample text"} />);
    expect(container).toBeTruthy();
  });
});
