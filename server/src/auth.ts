import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { prisma } from "./db.js";
import { env, ACCESS_TTL_MIN, REFRESH_TTL_DAYS } from "./env.js";
import crypto from "crypto";

export type JwtClaims = { sub: string; email: string };

export function signAccessToken(claims: JwtClaims) {
  return jwt.sign(claims, env.JWT_ACCESS_SECRET, { expiresIn: `${ACCESS_TTL_MIN}m` });
}

export function signRefreshToken(claims: JwtClaims) {
  return jwt.sign(claims, env.JWT_REFRESH_SECRET, { expiresIn: `${REFRESH_TTL_DAYS}d` });
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtClaims;
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtClaims;
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function sha256(input: string) {
  return crypto.createHash("sha256").update(input).digest("hex");
}

export async function storeRefreshToken(userId: string, refreshToken: string) {
  const tokenHash = sha256(refreshToken);
  await prisma.refreshToken.create({ data: { userId, tokenHash } });
}

export async function revokeRefreshToken(refreshToken: string) {
  const tokenHash = sha256(refreshToken);
  await prisma.refreshToken.updateMany({
    where: { tokenHash, revokedAt: null },
    data: { revokedAt: new Date() }
  });
}

export async function isRefreshTokenActive(refreshToken: string) {
  const tokenHash = sha256(refreshToken);
  const rt = await prisma.refreshToken.findFirst({ where: { tokenHash, revokedAt: null } });
  return !!rt;
}
