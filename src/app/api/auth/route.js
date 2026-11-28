import { NextResponse } from "next/server";
import { promisify } from "node:util";
import { randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { readStore } from "@/lib/store";
import { writeStore } from "@/lib/store";

const scrypt = promisify(scryptCallback);

export async function POST(request) {
  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const role = body.role === "provider" ? "provider" : "client";

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const store = await readStore();
  store.accounts ||= [];

  if (body.action === "register") {
    const name = String(body.name || "").trim();
    if (!name || password.length < 10) {
      return NextResponse.json(
        { error: "Enter your name and a password of at least 10 characters." },
        { status: 400 },
      );
    }
    if (store.accounts.some((account) => account.email === email)) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const salt = randomBytes(16).toString("hex");
    const passwordHash = (await scrypt(password, salt, 64)).toString("hex");
    const account = { id: randomUUID(), name, email, role, salt, passwordHash };
    store.accounts.push(account);
    await writeStore(store);

    return NextResponse.json({ user: { id: account.id, name, email, role } }, { status: 201 });
  }

  const account = store.accounts.find((entry) => entry.email === email);
  if (!account) {
    return NextResponse.json({ error: "No account found for this email. Create an account first." }, { status: 401 });
  }
  const passwordHash = Buffer.from(await scrypt(password, account.salt, 64));
  if (!timingSafeEqual(passwordHash, Buffer.from(account.passwordHash, "hex"))) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  return NextResponse.json({
    user: { id: account.id, name: account.name, email: account.email, role: account.role },
  });
}
