import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export async function POST(request) {
  const body = await request.json();
  const email = String(body.email || "").trim();
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const store = await readStore();
  const role = body.role || "client";
  return NextResponse.json({
    token: `demo-${Buffer.from(`${email}:${role}`).toString("base64")}`,
    user: { ...store.user, email, role },
  });
}
