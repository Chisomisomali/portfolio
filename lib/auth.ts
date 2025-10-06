import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev";

export type AdminTokenPayload = {
  email: string;
};

export function signAdminToken(payload: AdminTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyAdminToken(token?: string): AdminTokenPayload | null {
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as AdminTokenPayload;
  } catch {
    return null;
  }
}
