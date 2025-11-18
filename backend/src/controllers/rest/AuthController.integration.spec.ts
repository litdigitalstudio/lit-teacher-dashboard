import { PlatformTest } from "@tsed/platform-http/testing";
import SuperTest from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { Server } from "../../Server.js";
import { AuthController } from "./AuthController.js";

describe("AuthController Integration", () => {
  beforeAll(async () => {
    process.env.AUTH_USER = "unittestuser";
    process.env.AUTH_PASS = "unittestpass";
    await PlatformTest.bootstrap(Server, {
      mount: {
        "/": [AuthController]
      }
    })();
  });
  afterAll(PlatformTest.reset);

  it("should login with valid credentials and return JWT", async () => {
    const request = SuperTest(PlatformTest.callback());
    const response = await request.post("/auth/login").send({ username: "unittestuser", password: "unittestpass" }).expect(200);
    expect(typeof response.text).toBe("string");
    expect(response.text.length).toBeGreaterThan(10);
  });

  it("should fail login with invalid credentials", async () => {
    const request = SuperTest(PlatformTest.callback());
    const response = await request.post("/auth/login").send({ username: "wrong", password: "wrong" }).expect(401);
    expect(response.body).toMatchObject({
      message: "Invalid credentials",
      status: 401,
      name: "UNAUTHORIZED"
    });
  });

  it("should logout and return message", async () => {
    const request = SuperTest(PlatformTest.callback());
    const response = await request.post("/auth/logout").expect(200);
    expect(response.body).toEqual({ message: "Logged out (client should delete token)" });
  });
});
