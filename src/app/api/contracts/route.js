import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readStore, writeStore } from "@/lib/store";
import { getAuthenticatedAccount, unauthorized, requireSameOrigin, badOrigin } from "@/lib/api-auth";

export async function GET(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();

  const store = await readStore();
  const contracts = (store.contracts || []).filter(
    (contract) => contract.clientAccountId === account.id || contract.providerAccountId === account.id,
  );
  return NextResponse.json(contracts);
}

export async function POST(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  if (account.role !== "client") {
    return NextResponse.json({ error: "Only client accounts can create agreements." }, { status: 403 });
  }
  if (!requireSameOrigin(request)) return badOrigin();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "A valid JSON body is required." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });

  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const providerEmail = typeof body.providerEmail === "string" ? body.providerEmail.trim().toLowerCase() : "";
  const amount = Number(body.amount);
  if (title.length < 1 || title.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(providerEmail)) {
    return NextResponse.json({ error: "A title (up to 200 characters) and valid provider email are required." }, { status: 400 });
  }
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000_000) {
    return NextResponse.json({ error: "Amount must be a positive number within the supported limit." }, { status: 400 });
  }

  const store = await readStore();
  const contract = {
    id: `SF-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`,
    title,
    category: typeof body.category === "string" && body.category.trim().length <= 120
      ? body.category.trim() || "Web & Mobile Development"
      : "Web & Mobile Development",
    client: account.name,
    clientAccountId: account.id,
    provider: providerEmail,
    providerAccountId: null,
    amount,
    status: "Draft",
    milestones: [
      { id: randomUUID(), name: "Kickoff & Architecture", amount: amount * 0.4, status: "Draft" },
      { id: randomUUID(), name: "Design Delivery", amount: amount * 0.3, status: "Draft" },
      { id: randomUUID(), name: "Final Delivery", amount: amount * 0.3, status: "Draft" },
    ],
  };
  store.contracts.unshift(contract);
  await writeStore(store);
  return NextResponse.json(contract, { status: 201 });
}
