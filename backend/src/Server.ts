// import "@tsed/platform-log-request"; // remove this import if you don&#x27;t want log request
import "@tsed/platform-koa"; // /!\ keep this import
import "@tsed/ajv";
import "@tsed/scalar";

import { join } from "node:path";

import { Configuration, Inject } from "@tsed/di";
import { application } from "@tsed/platform-http";
import { Pool } from "pg";

import { config } from "./config/index.js";
import * as rest from "./controllers/rest/index.js";
import { PG_CONNECTION } from "./db/PostgresConnection.js";

@Configuration({
  ...config,
  database: {
    postgres: {
      user: config.envs.POSTGRES_USER,
      host: config.envs.POSTGRES_HOST,
      database: config.envs.POSTGRES_DB,
      password: config.envs.POSTGRES_PASSWORD,
      port: config.envs.POSTGRES_PORT,
      ssl: config.envs.POSTGRES_SSL === "true" ? { rejectUnauthorized: false } : false
    }
  },
  acceptMimes: ["application/json"],
  httpPort: process.env.PORT || 8083,
  httpsPort: false, // CHANGE
  mount: {
    "/rest": [...Object.values(rest)]
  },
  scalar: [
    {
      path: "/doc",
      specVersion: "3.0.1",
      outFile: process.env.NODE_ENV === "test" ? undefined : `./spec/openapi.json`,
      spec: {
        components: {
          securitySchemes: {
            bearerAuth: {
              type: "http",
              scheme: "bearer",
              bearerFormat: "JWT"
            }
          }
        },
        security: [
          {
            bearerAuth: []
          }
        ]
      }
    }
  ],
  middlewares: ["@koa/cors", "koa-compress", "koa-override", "koa-bodyparser"],
  views: {
    root: join(process.cwd(), "../views"),
    extensions: {
      ejs: "ejs"
    }
  }
})
export class Server {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  protected app = application();
}
