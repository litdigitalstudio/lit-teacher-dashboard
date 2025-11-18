import { render } from "@testing-library/react";
import LastWeekTrendingError from "./LastWeekTrendingError";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

describe("LastWeekTrendingError", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <LastWeekTrendingError />
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
