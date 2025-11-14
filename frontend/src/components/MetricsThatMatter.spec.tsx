import { render } from "@testing-library/react";
import MetricsThatMatter from "./MetricsThatMatter";
import { describe, it, expect, beforeAll } from "vitest";

// Mock ResizeObserver for Recharts
beforeAll(() => {
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe("MetricsThatMatter", () => {
  it("renders without crashing", () => {
    const { container } = render(<MetricsThatMatter />);
    expect(container).toBeTruthy();
  });
});
