import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readStore, writeStore } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.contracts);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title?.trim() || !body.providerEmail?.trim()) {
    return NextResponse.json({ error: "Agreement title and provider email are required." }, { status: 400 });
  }

  const store = await readStore();
  const contract = {
    id: `SF-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`,
    title: body.title.trim(),
    category: body.category || "Web & Mobile Development",
    client: body.clientName || store.user.name,
    provider: body.providerEmail.trim(),
    amount: Number(body.amount) || 850000,
    status: "Draft",
    milestones: body.milestones || [
      { id: "m1", name: "Kickoff & Architecture", amount: 340000, status: "Draft" },
      { id: "m2", name: "Design Delivery", amount: 255000, status: "Draft" },
      { id: "m3", name: "Final Delivery", amount: 255000, status: "Draft" },
    ],
  };
  store.contracts.unshift(contract);
  await writeStore(store);
  return NextResponse.json(contract, { status: 201 });
}
