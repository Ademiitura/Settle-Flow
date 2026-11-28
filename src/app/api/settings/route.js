import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ user: store.user, settings: store.settings });
}

export async function PUT(request) {
  const body = await request.json();
  const store = await readStore();
  store.user = { ...store.user, ...body.user };
  store.settings = { ...store.settings, ...body.settings };
  await writeStore(store);
  return NextResponse.json({ user: store.user, settings: store.settings });
}
