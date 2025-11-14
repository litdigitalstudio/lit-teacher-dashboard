import { Unauthorized } from "@tsed/exceptions";
import { beforeEach, describe, expect, it, vi } from "vitest";

import * as jwtUtils from "../utils/jwtUtils.js";
import { AuthMiddleware } from "./AuthMiddleware.js";

describe("AuthMiddleware", () => {
  let middleware: AuthMiddleware;
  let next: () => void;
  let request: any;
  let response: any;

  beforeEach(() => {
    middleware = new AuthMiddleware();
    next = vi.fn();
    request = { headers: {} };
    response = {};
  });

  it("throws Unauthorized if no Authorization header", async () => {
    await expect(middleware.use(request, response, next)).rejects.toThrow(Unauthorized);
  });

  it("throws Unauthorized if Authorization header is not Bearer", async () => {
    request.headers["authorization"] = "Basic abc";
    await expect(middleware.use(request, response, next)).rejects.toThrow(Unauthorized);
  });

  it("throws Unauthorized if token is invalid", async () => {
    request.headers["authorization"] = "Bearer invalidtoken";
    vi.spyOn(jwtUtils, "verifyToken").mockResolvedValue(null);
    await expect(middleware.use(request, response, next)).rejects.toThrow(Unauthorized);
  });

  it("sets request.user and calls next if token is valid", async () => {
    request.headers["authorization"] = "Bearer validtoken";
    const payload = { id: "user1" };
    vi.spyOn(jwtUtils, "verifyToken").mockResolvedValue(payload);
    await middleware.use(request, response, next);
    expect(request.user).toEqual(payload);
    expect(next).toHaveBeenCalled();
  });
});
