import { render } from "@testing-library/react";
import ShoutOuts from "./ShoutOuts";
import { describe, it, expect } from "vitest";

describe("ShoutOuts", () => {
  it("renders without crashing", () => {
    const { container } = render(<ShoutOuts />);
    expect(container).toBeTruthy();
  });
});
