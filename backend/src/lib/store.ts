import type { User } from "@prisma/client";
import { prisma } from "./prisma.js";

export type UserRecord = User;

export const findUserByEmail = (email: string) =>
  prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });

export const findUserById = (id: string) => prisma.user.findUnique({ where: { id } });

export const createUser = (input: {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: string;
}) =>
  prisma.user.create({
    data: { ...input, email: input.email.trim().toLowerCase() },
  });

const refreshTokens = new Map<string, string>();

export function storeRefreshToken(token: string, userId: string): void {
  refreshTokens.set(token, userId);
}

export function getUserIdByRefreshToken(token: string): string | undefined {
  return refreshTokens.get(token);
}

export function rotateRefreshToken(oldToken: string, newToken: string, userId: string): void {
  refreshTokens.delete(oldToken);
  refreshTokens.set(newToken, userId);
}
