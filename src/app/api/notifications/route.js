import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.notifications);
}

export async function PATCH(request) {
  const body = await request.json();
  const store = await readStore();
  const notification = store.notifications.find((item) => item.id === body.id);
  if (!notification) {
    return NextResponse.json({ error: "Notification not found." }, { status: 404 });
  }
  notification.read = body.read !== false;
  await writeStore(store);
  return NextResponse.json(notification);
}
