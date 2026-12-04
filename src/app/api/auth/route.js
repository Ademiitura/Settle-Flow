import { NextResponse } from "next/server";
import { promisify } from "node:util";
import {
  randomBytes,
  randomUUID,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { readStore, writeStore } from "@/lib/store";
import {
  SESSION_COOKIE,
  hashSessionToken,
  requireSameOrigin,
  badOrigin,
  sessionExpiry,
} from "@/lib/api-auth";

const scrypt = promisify(scryptCallback);
const COOKIE_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function publicAccount(account) {
  return { id: account.id, name: account.name, email: account.email, role: account.role };
}

export async function POST(request) {
  if (!requireSameOrigin(request)) return badOrigin();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "A valid JSON body is required." }, { status: 400 });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const action = body.action === "register" ? "register" : "signin";
  const role = body.role === "provider" ? "provider" : "client";

  if (!EMAIL_PATTERN.test(email) || !password) {
    return NextResponse.json({ error: "A valid email and password are required." }, { status: 400 });
  }

  const store = await readStore();
  store.accounts ||= [];
  store.sessions ||= [];

  let account;
  if (action === "register") {
    const name = String(body.name || "").trim();
    if (name.length < 1 || name.length > 120 || password.length < 10) {
      return NextResponse.json(
        { error: "Enter a name (up to 120 characters) and a password of at least 10 characters." },
        { status: 400 },
      );
    }
    if (store.accounts.some((entry) => entry.email === email)) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const salt = randomBytes(16).toString("hex");
    const passwordHash = (await scrypt(password, salt, 64)).toString("hex");
    account = { id: randomUUID(), name, email, role, salt, passwordHash };
    store.accounts.push(account);

    // Associate seeded demo records only when the registering account matches
    // the legacy display name; never assign those records to arbitrary users.
    store.contracts ||= [];
    for (const contract of store.contracts) {
      if (!contract.clientAccountId && role === "client" && contract.client === name) {
        contract.clientAccountId = account.id;
      }
      if (!contract.providerAccountId && role === "provider" && contract.provider === name) {
        contract.providerAccountId = account.id;
      }
    }
    for (const notification of store.notifications || []) {
      if (!notification.accountId && role === "client" && notification.id === "notification-m2" &&
          store.contracts.some((contract) => contract.clientAccountId === account.id &&
            (contract.milestones || []).some((milestone) => milestone.id === "m2"))) {
        notification.accountId = account.id;
      }
    }
    // Associate seeded demo records only when a new account's display name matches.
    store.contracts ||= [];
    for (const contract of store.contracts) {
      if (!contract.clientAccountId && role === "client" && contract.client === name) contract.clientAccountId = account.id;
      if (!contract.providerAccountId && role === "provider" && contract.provider === name) contract.providerAccountId = account.id;
    }
    for (const notification of store.notifications || []) {
      if (!notification.accountId && role === "client" && notification.id === "notification-m2" &&
          store.contracts.some((contract) => contract.clientAccountId === account.id && (contract.milestones || []).some((milestone) => milestone.id === "m2"))) {
        notification.accountId = account.id;
      }
    }
  } else {
    account = store.accounts.find((entry) => entry.email === email);
    if (!account) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
    const expectedHash = Buffer.from(account.passwordHash, "hex");
    const actualHash = Buffer.from(await scrypt(password, account.salt, 64));
    if (expectedHash.length !== actualHash.length || !timingSafeEqual(actualHash, expectedHash)) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
  }

  // Opaque token is stored only as a hash server-side; browser receives HttpOnly cookie.
  const token = randomBytes(32).toString("base64url");
  const expiresAt = sessionExpiry();
  store.sessions = store.sessions.filter((session) => session.expiresAt > Date.now());
  store.sessions.push({
    id: randomUUID(),
    accountId: account.id,
    tokenHash: hashSessionToken(token),
    expiresAt,
    createdAt: Date.now(),
  });
  await writeStore(store);

  const response = NextResponse.json({ user: publicAccount(account) }, { status: action === "register" ? 201 : 200 });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
    expires: new Date(expiresAt),
  });
  return response;
}
