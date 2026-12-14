import { createHash, randomInt, randomBytes } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { getServerEnv, requireServerEnv } from "@/lib/env";

export const SESSION_COOKIE_NAME = "learntrack_session";

export function generateSixDigitOtp(): string {
  return String(randomInt(100000, 1000000));
}

export function hashToken(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function generateSessionToken(): string {
  return randomBytes(32).toString("hex");
}

function getJwtSecretBytes(): Uint8Array {
  const secret = requireServerEnv("AUTH_SESSION_SECRET");
  return new TextEncoder().encode(secret);
}

export interface SignedSessionClaims {
  sessionId: string;
  userId: string;
  role: "USER" | "ADMIN";
}

export async function signSessionJwt(claims: SignedSessionClaims): Promise<string> {
  const { AUTH_SESSION_TTL_SECONDS } = getServerEnv();

  return new SignJWT({
    sid: claims.sessionId,
    uid: claims.userId,
    role: claims.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${AUTH_SESSION_TTL_SECONDS}s`)
    .sign(getJwtSecretBytes());
}

export async function verifySessionJwt(token: string): Promise<SignedSessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretBytes());
    const sessionId = payload.sid;
    const userId = payload.uid;
    const role = payload.role;

    if (
      typeof sessionId !== "string" ||
      typeof userId !== "string" ||
      (role !== "USER" && role !== "ADMIN")
    ) {
      return null;
    }

    return { sessionId, userId, role };
  } catch {
    return null;
  }
}
