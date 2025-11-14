import { render } from "@testing-library/react";
import ThisWeekTrendingErr from "./ThisWeekTrendingErr";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

describe("ThisWeekTrendingErr", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <ThisWeekTrendingErr />
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
