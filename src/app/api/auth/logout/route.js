import { NextResponse } from "next/server";
import { hashSessionToken, requireSameOrigin, badOrigin, SESSION_COOKIE } from "@/lib/api-auth";
import { readStore, writeStore } from "@/lib/store";

export async function POST(request) {
  if (!requireSameOrigin(request)) return badOrigin();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    const store = await readStore();
    store.sessions = (store.sessions || []).filter(
      (session) => session.tokenHash !== hashSessionToken(token),
    );
    await writeStore(store);
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
  return response;
}
