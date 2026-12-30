import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import type { JWT } from "next-auth/jwt";
import { isRoleCheckStale, loadUserRole } from "@/lib/roleRefresh";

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

async function refreshRoleIfStale(token: JWT): Promise<JWT> {
  if (!token.sub || !isRoleCheckStale(token.roleCheckedAt)) {
    return token;
  }

  try {
    const role = await loadUserRole(token.sub);
    if (role) {
      token.role = role;
    }
    token.roleCheckedAt = Date.now();
  } catch (error) {
    console.error("Could not refresh user role:", error);
  }

  return token;
}

/** Only admin accounts. Use for listing, editing, or deleting private data. */
export async function requireAdmin(
  request: NextRequest
): Promise<AuthSuccess | AuthFailure> {
  const token = await readToken(request);
  if (!token) {
    return { ok: false, response: unauthorized() };
  }

  const freshToken = await refreshRoleIfStale(token);
  if (freshToken.role !== "admin") {
    return { ok: false, response: unauthorized() };
  }
  return { ok: true, token: freshToken };
}

export function normalizeEmail(email: unknown): string {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

type ApplicantAuthSuccess = AuthSuccess & { email: string };

/**
 * Signed-in student whose Google email matches the form email.
 * Use this for recruitment and TSP submit.
 */
export async function requireApplicantEmail(
  request: NextRequest,
  submittedEmail: unknown
): Promise<ApplicantAuthSuccess | AuthFailure> {
  const auth = await requireSignedIn(request);
  if (!auth.ok) return auth;

  const sessionEmail =
    typeof auth.token.email === "string" ? auth.token.email.trim() : "";
  if (!sessionEmail) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, msg: "Signed-in account has no email" },
        { status: 400 }
      ),
    };
  }

  if (normalizeEmail(submittedEmail) !== normalizeEmail(sessionEmail)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          msg: "Please use the email from your signed-in Google account",
        },
        { status: 403 }
      ),
    };
  }

  return { ok: true, token: auth.token, email: sessionEmail };
}
