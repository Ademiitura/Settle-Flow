import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readStore, writeStore } from "@/lib/store";

export async function POST(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  if (!["approve", "revision", "dispute"].includes(body.action)) {
    return NextResponse.json({ error: "Invalid milestone action." }, { status: 400 });
  }
  if (body.action === "approve") {
    return NextResponse.json(
      { error: "On-chain milestone release is unavailable because the Soroban escrow contract has not been deployed." },
      { status: 503 },
    );
  }

  const store = await readStore();
  for (const contract of store.contracts) {
    const milestone = contract.milestones.find((item) => item.id === id);
    if (!milestone) continue;

    milestone.status =
      body.action === "approve" ? "Settled" :
      body.action === "revision" ? "Revision Requested" : "In Dispute";

    if (body.action === "approve") {
      store.transactions.unshift({
        id: `TX-${randomUUID().slice(0, 8).toUpperCase()}`,
        contractId: contract.id,
        milestoneId: milestone.id,
        type: "payout",
        amount: milestone.amount,
        status: "Settled",
        createdAt: new Date().toISOString(),
      });
    }
    store.notifications.unshift({
      id: `notification-${randomUUID().slice(0, 8)}`,
      category: body.action === "approve" ? "escrow" : "action",
      title: `${milestone.name}: ${milestone.status}`,
      body: body.feedback || `Milestone action ${body.action} was recorded.`,
      read: false,
    });
    await writeStore(store);
    return NextResponse.json({ milestone, contract });
  }
  return NextResponse.json({ error: "Milestone not found." }, { status: 404 });
}
