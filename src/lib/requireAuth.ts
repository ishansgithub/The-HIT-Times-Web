import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import type { JWT } from "next-auth/jwt";

type AuthFailure = { ok: false; response: NextResponse };
type AuthSuccess = { ok: true; token: JWT };

async function readToken(request: NextRequest) {
  return getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
}

function unauthorized() {
  return NextResponse.json(
    { success: false, msg: "Unauthorized" },
    { status: 401 }
  );
}

/** Any signed-in Google user. Use for student actions like uploads and confirmation email. */
export async function requireSignedIn(
  request: NextRequest
): Promise<AuthSuccess | AuthFailure> {
  const token = await readToken(request);
  if (!token) {
    return { ok: false, response: unauthorized() };
  }
  return { ok: true, token };
}

/** Only admin accounts. Use for listing, editing, or deleting private data. */
export async function requireAdmin(
  request: NextRequest
): Promise<AuthSuccess | AuthFailure> {
  const token = await readToken(request);
  if (!token || token.role !== "admin") {
    return { ok: false, response: unauthorized() };
  }
  return { ok: true, token };
}
