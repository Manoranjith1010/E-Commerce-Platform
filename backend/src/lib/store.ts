export type UserRecord = {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
};

const users = new Map<string, UserRecord>();
const refreshTokens = new Map<string, string>();

export function findUserByEmail(email: string): UserRecord | undefined {
  const normalizedEmail = email.trim().toLowerCase();

  for (const user of users.values()) {
    if (user.email === normalizedEmail) {
      return user;
    }
  }

  return undefined;
}

export function findUserById(id: string): UserRecord | undefined {
  return users.get(id);
}

export function createUser(input: Omit<UserRecord, "createdAt" | "updatedAt">): UserRecord {
  const now = new Date();
  const user: UserRecord = {
    ...input,
    email: input.email.trim().toLowerCase(),
    createdAt: now,
    updatedAt: now,
  };

  users.set(user.id, user);
  return user;
}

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