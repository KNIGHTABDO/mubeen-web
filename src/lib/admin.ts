import { NextResponse } from "next/server";

export function requireAdmin(request: Request) {
  const expected = process.env.MUBEEN_ADMIN_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      { error: "Missing MUBEEN_ADMIN_PASSWORD environment variable." },
      { status: 500 },
    );
  }

  const provided = request.headers.get("x-admin-password");

  if (!provided || provided !== expected) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  return null;
}

