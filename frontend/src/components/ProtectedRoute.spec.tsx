import { render } from "@testing-library/react";
import ProtectedRoute from "./ProtectedRoute";
import { MemoryRouter } from "react-router-dom";
import { ClientConfigProvider } from "../context/ClientConfigContext";
import { describe, it, expect, vi } from "vitest";

// Mock the useAuth hook
vi.mock("../hooks/useAuth", () => ({
  useAuth: () => ({
    isAuthenticated: true
  })
}));

describe("ProtectedRoute", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <ClientConfigProvider>
          <ProtectedRoute />
        </ClientConfigProvider>
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
