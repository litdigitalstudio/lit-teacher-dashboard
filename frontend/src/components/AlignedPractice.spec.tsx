import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import AlignedPractice from "./AlignedPractice";

describe("AlignedPractice", () => {
  it("renders without crashing", () => {
    const { container } = render(<AlignedPractice />);
    expect(container).toBeTruthy();
  });
});
