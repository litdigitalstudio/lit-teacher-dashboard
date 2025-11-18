import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import Login from "./Login";
import { describe, it, beforeEach, expect, vi, afterEach } from "vitest";

import * as sdk from "../client/sdk.gen";
vi.mock("../client/sdk.gen", () => ({
  login: vi.fn()
}));
const login = sdk.login as unknown as ReturnType<typeof vi.fn>;

describe("Login Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders login form", () => {
    render(<Login />);
    // Check header (h2)
    expect(screen.getByRole("heading", { name: /login/i, level: 2 })).toBeInTheDocument();
    // Check button
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it("shows error if username or password is missing", async () => {
    render(<Login />);
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByText(/please enter both username and password/i)).toBeInTheDocument();
  });

  it("calls login and sets jwt on success", async () => {
    login.mockResolvedValueOnce({ data: "fake-jwt-token" });
    const onLogin = vi.fn();
    render(<Login onLogin={onLogin} />);
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: "user" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "pass" } });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    await waitFor(() => {
      expect(login).toHaveBeenCalledWith({ body: { username: "user", password: "pass" } });
      expect(sessionStorage.getItem("jwt")).toBe("fake-jwt-token");
      expect(onLogin).toHaveBeenCalledWith("user", "pass");
    });
  });

  it("shows error if login returns no token", async () => {
    login.mockResolvedValueOnce({ data: "" });
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: "user" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "pass" } });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByText(/login failed: no token returned/i)).toBeInTheDocument();
  });

  it("shows error on login failure", async () => {
    login.mockRejectedValueOnce(new Error("fail"));
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: "user" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "pass" } });
    fireEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByText(/login failed: invalid credentials or server error/i)).toBeInTheDocument();
  });
});
