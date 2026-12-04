import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export const SESSION_COOKIE = "settleflow-session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function hashSessionToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export async function getAuthenticatedAccount(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const store = await readStore();
  const session = (store.sessions || []).find((item) => item.tokenHash === hashSessionToken(token));
  if (!session || session.expiresAt <= Date.now()) return null;
  return store.accounts.find((account) => account.id === session.accountId) || null;
}

export function unauthorized() {
  return NextResponse.json({ error: "Authentication required." }, { status: 401 });
}

export function forbidden() {
  return NextResponse.json({ error: "You are not allowed to perform this action." }, { status: 403 });
}

export function requireSameOrigin(request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

export function badOrigin() {
  return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
}

export function sessionExpiry() {
  return Date.now() + SESSION_TTL_MS;
}
