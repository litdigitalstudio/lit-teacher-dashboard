import { PlatformTest } from "@tsed/platform-http/testing";
import SuperTest from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { Server } from "../../Server.js";
import { HealthController } from "./HealthController.js";

describe("HealthController", () => {
  beforeAll(
    PlatformTest.bootstrap(Server, {
      mount: {
        "/": [HealthController]
      }
    })
  );
  afterAll(PlatformTest.reset);

  it("should call GET /health", async () => {
    const request = SuperTest(PlatformTest.callback());
    const response = await request.get("/health").expect(200);

    expect(response.text).toEqual("ok");
  });
});
