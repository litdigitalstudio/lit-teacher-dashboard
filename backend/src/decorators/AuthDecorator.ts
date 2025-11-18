import { useDecorators } from "@tsed/core";
import { UseAuth } from "@tsed/platform-middlewares";
import { In, Returns, Security } from "@tsed/schema";

import { AuthMiddleware } from "../middleware/AuthMiddleware.js";

export function JwtAuth(): Function {
  return useDecorators(UseAuth(AuthMiddleware), Security("bearerAuth"), Returns(401), Returns(403));
}
