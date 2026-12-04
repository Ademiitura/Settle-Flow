import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import { getAuthenticatedAccount, unauthorized, requireSameOrigin, badOrigin } from "@/lib/api-auth";

export async function GET(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  const store = await readStore();
  return NextResponse.json((store.notifications || []).filter((item) => item.accountId === account.id));
}

export async function PATCH(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  if (!requireSameOrigin(request)) return badOrigin();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "A valid JSON body is required." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });
  if (typeof body.id !== "string" || typeof body.read !== "boolean") {
    return NextResponse.json({ error: "Notification id and boolean read value are required." }, { status: 400 });
  }

  const store = await readStore();
  const notification = (store.notifications || []).find(
    (item) => item.id === body.id && item.accountId === account.id,
  );
  if (!notification) return NextResponse.json({ error: "Notification not found." }, { status: 404 });

  notification.read = body.read;
  await writeStore(store);
  return NextResponse.json(notification);
}
