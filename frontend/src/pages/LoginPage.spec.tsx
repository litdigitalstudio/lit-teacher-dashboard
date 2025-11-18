import { render } from "@testing-library/react";
import LoginPage from "./LoginPage";
import { MemoryRouter } from "react-router-dom";
import { ClientConfigProvider } from "../context/ClientConfigContext";
import { describe, it, expect, vi } from "vitest";

// Mock the SDK functions
vi.mock("../client/sdk.gen", () => ({
  login: vi.fn()
}));

describe("LoginPage", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <ClientConfigProvider>
          <LoginPage />
        </ClientConfigProvider>
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
