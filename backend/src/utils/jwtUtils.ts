import { jwtVerify, SignJWT } from "jose";

import { envs } from "../config/envs/index.js";

export async function generateToken(payload: Record<string, unknown>) {
  // jose requires the secret to be a Uint8Array
  const secret = new TextEncoder().encode(envs.JWT_SECRET);
  // expiration time set to 24 hours for demo purposes
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setExpirationTime("24h").sign(secret);
}

export async function verifyToken(token: string) {
  const secret = new TextEncoder().encode(envs.JWT_SECRET);
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (err) {
    return null;
  }
}
