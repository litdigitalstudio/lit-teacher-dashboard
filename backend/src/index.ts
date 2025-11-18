import { $log } from "@tsed/logger";
import { PlatformKoa } from "@tsed/platform-koa";

import { Server } from "./Server.js";

const SIG_EVENTS = [
  "beforeExit",
  "SIGHUP",
  "SIGINT",
  "SIGQUIT",
  "SIGILL",
  "SIGTRAP",
  "SIGABRT",
  "SIGBUS",
  "SIGFPE",
  "SIGUSR1",
  "SIGSEGV",
  "SIGUSR2",
  "SIGTERM"
];

try {
  const platform = await PlatformKoa.bootstrap(Server);
  await platform.listen();

  SIG_EVENTS.forEach((evt) =>
    process.on(evt, async () => {
      await platform.stop();
      process.exit(0);
    })
  );

  ["uncaughtException", "unhandledRejection"].forEach((evt) =>
    process.on(evt, async (error) => {
      $log.error({ event: "SERVER_" + evt.toUpperCase(), message: error.message, stack: error.stack });
      await platform.stop();
      process.exit(1);
    })
  );
} catch (error) {
  $log.error({ event: "SERVER_BOOTSTRAP_ERROR", message: error.message, stack: error.stack });
  process.exit(1);
}
