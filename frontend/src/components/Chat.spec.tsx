import { render } from "@testing-library/react";
import Chat from "./Chat";
import { describe, it, expect } from "vitest";

describe("Chat", () => {
  it("renders without crashing", () => {
    const { container } = render(<Chat />);
    expect(container).toBeTruthy();
  });
});
