import { render } from "@testing-library/react";
import Utils from "./Utils";
import { describe, it, expect, vi } from "vitest";

// Mock the SDK functions
vi.mock("../client/sdk.gen", () => ({
  flushLlmCache: vi.fn(),
  mockDataControllerIngestMockData: vi.fn()
}));

describe("Utils", () => {
  it("renders without crashing", () => {
    const { container } = render(<Utils />);
    expect(container).toBeTruthy();
  });
});
