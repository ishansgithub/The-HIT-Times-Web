import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";

/** How often we reload a user's role from MongoDB. */
export const ROLE_REFRESH_MS = 5 * 60 * 1000;

export function isRoleCheckStale(checkedAt: unknown): boolean {
  return typeof checkedAt !== "number" || Date.now() - checkedAt >= ROLE_REFRESH_MS;
}

export async function loadUserRole(userId: string): Promise<string | null> {
  await dbConnect();
  const dbUser = await User.findOne({ userId });
  return dbUser?.role ?? null;
}
