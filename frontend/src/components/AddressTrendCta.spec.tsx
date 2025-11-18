import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import AddressTrendCta from "./AddressTrendCta";
import { MemoryRouter } from "react-router-dom";

describe("AddressTrendCta", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <AddressTrendCta />
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
