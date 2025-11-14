import { render } from "@testing-library/react";
import LastWeekTrendingError from "./LastWeekTrendingError";
import { describe, it, expect } from "vitest";

describe("LastWeekTrendingError", () => {
  it("renders without crashing", () => {
    const { container } = render(<LastWeekTrendingError />);
    expect(container).toBeTruthy();
  });
});
