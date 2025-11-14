import { render } from "@testing-library/react";
import Agent from "./Agent";
import { describe, it, expect } from "vitest";

describe("Agent", () => {
  it("renders without crashing", () => {
    const { container } = render(<Agent />);
    expect(container).toBeTruthy();
  });
});
