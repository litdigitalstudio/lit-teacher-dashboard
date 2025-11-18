import { render } from "@testing-library/react";
import Loading from "./Loading";
import { describe, it, expect } from "vitest";

describe("Loading", () => {
  it("renders without crashing", () => {
    const { container } = render(<Loading />);
    expect(container).toBeTruthy();
  });
});
