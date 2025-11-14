import { PlatformTest } from "@tsed/platform-http/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { HealthController } from "./HealthController.js";

describe("HealthController", () => {
  beforeEach(PlatformTest.create);
  afterEach(PlatformTest.reset);

  it("should do something", () => {
    const instance = PlatformTest.get<HealthController>(HealthController);
    // const instance = PlatformTest.invoke<HealthController>(HealthController); // get fresh instance

    expect(instance).toBeInstanceOf(HealthController);
  });
});
