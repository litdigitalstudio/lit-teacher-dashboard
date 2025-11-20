import { render } from "@testing-library/react";
import Tooltip from "./Tooltip";
import { describe, it, expect } from "vitest";

describe("Tooltip", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <Tooltip show={true} position={{ top: 0, left: 0 }}>
        Test content
      </Tooltip>
    );
    expect(container).toBeTruthy();
  });
});
