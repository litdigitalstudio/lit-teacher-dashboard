import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrExplain from "./InsightErrExplain";

describe("InsightErrExplain", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <InsightErrExplain
        loading={false}
        title="Sample Error Title"
        body="This is a sample explanation body text that describes what the error is about."
      />
    );
    expect(container).toBeTruthy();
  });
});
