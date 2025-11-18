import { Middleware, MiddlewareMethods, Next, Req, Res } from "@tsed/common";
import { Unauthorized } from "@tsed/exceptions";

import { verifyToken } from "../utils/jwtUtils.js";

@Middleware()
export class AuthMiddleware implements MiddlewareMethods {
  async use(@Req() request: any, @Res() response: any, @Next() next: any) {
    const authHeader = request.headers["authorization"];
    if (!authHeader || typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
      throw new Unauthorized("Missing or invalid Authorization header");
    }
    const token = authHeader.replace("Bearer ", "");
    const payload = await verifyToken(token);
    if (!payload) {
      throw new Unauthorized("Invalid or expired token");
    }
    request.user = payload;
    next();
  }
}
