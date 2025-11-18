import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InsightErrAddress from "./InsightErrAddress";

describe("InsightErrAddress", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <InsightErrAddress
        loading={false}
        class_impact="This error affects 75% of students in the class and may impact their reading progress."
        importance="Addressing this error is crucial for building foundational phonemic awareness skills."
        closingRemark="Early intervention will help prevent future reading difficulties and build confidence."
      />
    );
    expect(container).toBeTruthy();
  });
});
