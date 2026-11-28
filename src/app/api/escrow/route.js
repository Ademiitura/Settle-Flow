import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readStore, writeStore } from "@/lib/store";

export async function POST(request) {
  const body = await request.json();
  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "A valid escrow amount is required." }, { status: 400 });
  }

  const store = await readStore();
  const contract = store.contracts.find((item) => item.id === body.contractId) || store.contracts[0];
  contract.status = "Funded";
  const transaction = {
    id: `TX-${randomUUID().slice(0, 8).toUpperCase()}`,
    contractId: contract.id,
    type: "deposit",
    amount,
    status: "Settled",
    createdAt: new Date().toISOString(),
  };
  store.transactions.unshift(transaction);
  store.notifications.unshift({
    id: `notification-${randomUUID().slice(0, 8)}`,
    category: "escrow",
    title: `₦${amount.toLocaleString()} locked in escrow`,
    body: `Smart escrow for ${contract.title} was funded successfully.`,
    read: false,
  });
  await writeStore(store);
  return NextResponse.json({ contract, transaction });
}
