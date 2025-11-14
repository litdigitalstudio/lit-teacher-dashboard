import { render, screen, act, cleanup } from "@testing-library/react";
import { ClientConfigProvider } from "./ClientConfigContext";
import { useClientConfig } from "./useClientConfig";
import { describe, it, expect, beforeEach, afterEach } from "vitest";

const TestComponent = () => {
  const { jwt, setJwt, isConfigReady } = useClientConfig();
  return (
    <div>
      <span data-testid="jwt">{jwt}</span>
      <span data-testid="isConfigReady">{isConfigReady ? "ready" : "not-ready"}</span>
      <button onClick={() => setJwt("test-jwt")}>Set JWT</button>
      <button onClick={() => setJwt(null)}>Clear JWT</button>
    </div>
  );
};

describe("ClientConfigProvider", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });
  afterEach(() => {
    cleanup();
  });

  it("provides initial jwt from sessionStorage", () => {
    sessionStorage.setItem("jwt", "initial-jwt");
    render(
      <ClientConfigProvider>
        <TestComponent />
      </ClientConfigProvider>
    );
    expect(screen.getByTestId("jwt").textContent).toBe("initial-jwt");
  });

  it("sets and clears jwt correctly", () => {
    render(
      <ClientConfigProvider>
        <TestComponent />
      </ClientConfigProvider>
    );
    act(() => {
      screen.getByText("Set JWT").click();
    });
    expect(screen.getByTestId("jwt").textContent).toBe("test-jwt");
    expect(sessionStorage.getItem("jwt")).toBe("test-jwt");

    act(() => {
      screen.getByText("Clear JWT").click();
    });
    expect(screen.getByTestId("jwt").textContent).toBe("");
    expect(sessionStorage.getItem("jwt")).toBeNull();
  });

  it("throws error if used outside provider", () => {
    // useClientConfig must be called directly in the component body, not inside useEffect
    const Broken = () => {
      useClientConfig();
      return null;
    };
    expect(() => render(<Broken />)).toThrow(/useClientConfig must be used within a ClientConfigProvider/);
  });

  it("sets isConfigReady to true after mount", async () => {
    render(
      <ClientConfigProvider>
        <TestComponent />
      </ClientConfigProvider>
    );
    expect(screen.getByTestId("isConfigReady").textContent).toBe("ready");
  });
});
