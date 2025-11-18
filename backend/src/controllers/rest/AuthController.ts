import { Controller } from "@tsed/di";
import { Unauthorized } from "@tsed/exceptions";
import { BodyParams, Context } from "@tsed/platform-params";
import { Description, OperationId, Post, Property, Required, Returns } from "@tsed/schema";

import { envs } from "../../config/envs/index.js";
import { generateToken } from "../../utils/jwtUtils.js";

class LoginRequest {
  @Required()
  @Property()
  username: string;

  @Required()
  @Property()
  password: string;
}

@Controller("/auth")
export class AuthController {
  /**
   * POST /auth/login
   * Authenticates user and returns JWT
   */
  @Post("/login")
  @OperationId("login")
  @Returns(200, String)
  @Description("JWT token returned on successful login")
  @Returns(401, Object)
  @Description("Invalid credentials")
  async login(@BodyParams() body: LoginRequest, @Context() ctx: any) {
    const { username, password } = body || {};

    if (username === envs.AUTH_USER && password === envs.AUTH_PASS) {
      const token = await generateToken({ username });
      return token;
    }

    throw new Unauthorized("Invalid credentials");
  }

  /**
   * POST /auth/logout
   * Placeholder for logout (JWT is stateless)
   */
  @Post("/logout")
  @OperationId("logout")
  async logout(@Context() ctx: any) {
    return { message: "Logged out (client should delete token)" };
  }
}
