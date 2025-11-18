import { PlatformTest } from "@tsed/platform-http/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { AuthController } from "./AuthController.js";

describe("AuthController", () => {
  beforeEach(PlatformTest.create);
  afterEach(PlatformTest.reset);

  it("should instantiate", () => {
    const instance = PlatformTest.get<AuthController>(AuthController);
    expect(instance).toBeInstanceOf(AuthController);
  });

  it("should have login and logout methods", () => {
    const instance = PlatformTest.get<AuthController>(AuthController);
    expect(typeof instance.login).toBe("function");
    expect(typeof instance.logout).toBe("function");
  });
});
