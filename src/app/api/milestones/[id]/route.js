import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readStore, writeStore } from "@/lib/store";
import { getAuthenticatedAccount, unauthorized, requireSameOrigin, badOrigin } from "@/lib/api-auth";

export async function POST(request, { params }) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  if (!requireSameOrigin(request)) return badOrigin();
  if (account.role !== "client") return NextResponse.json({ error: "Only client accounts can review milestones." }, { status: 403 });

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "A valid JSON body is required." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "A JSON object body is required." }, { status: 400 });
  if (!["approve", "revision", "dispute"].includes(body.action)) {
    return NextResponse.json({ error: "Invalid milestone action." }, { status: 400 });
  }
  if (typeof body.feedback !== "undefined" && (typeof body.feedback !== "string" || body.feedback.length > 2000)) {
    return NextResponse.json({ error: "Feedback must be text up to 2000 characters." }, { status: 400 });
  }

  const store = await readStore();
  const contract = (store.contracts || []).find(
    (item) => item.clientAccountId === account.id && (item.milestones || []).some((milestone) => milestone.id === id),
  );
  if (!contract) return NextResponse.json({ error: "Milestone not found." }, { status: 404 });

  const milestone = contract.milestones.find((item) => item.id === id);
  if (body.action === "approve") {
    return NextResponse.json(
      { error: "On-chain milestone release is unavailable because the Soroban escrow contract has not been deployed." },
      { status: 503 },
    );
  }

  milestone.status = body.action === "revision" ? "Revision Requested" : "In Dispute";
  store.notifications.unshift({
    id: `notification-${randomUUID().slice(0, 8)}`,
    accountId: account.id,
    category: "action",
    title: `${milestone.name}: ${milestone.status}`,
    body: body.feedback || `Milestone action ${body.action} was recorded.`,
    read: false,
  });
  await writeStore(store);
  return NextResponse.json({ milestone, contract });
}
