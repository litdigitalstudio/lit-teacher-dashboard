import { constant, injectable } from "@tsed/di";
import { Pool } from "pg";

export const PG_CONNECTION = Symbol.for("PG_CONNECTION");

const dbProvider = injectable(PG_CONNECTION)
  .factory(() => {
    const config = constant<any>("database.postgres");
    const pool = new Pool(config);

    // Optional: Log connection and disconnection
    pool.on("connect", () => console.log("Connected to PostgreSQL"));
    pool.on("error", (err) => console.error("PostgreSQL pool error:", err));

    return pool;
  })
  .hooks({
    $onDestroy(pool) {
      console.log("Closing PostgreSQL pool");
      return pool.end();
    }
  });

export { dbProvider };
