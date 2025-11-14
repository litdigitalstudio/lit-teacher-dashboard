import { vi } from "vitest";

vi.mock("./src/db/PostgresConnection", () => ({
  PG_CONNECTION: Symbol.for("PG_CONNECTION"),
  dbProvider: {
    factory: () => ({
      query: vi.fn(),
      connect: vi.fn(),
      end: vi.fn()
    }),
    hooks: {
      $onDestroy: vi.fn()
    }
  }
}));
