import { NextResponse } from "next/server";

export async function POST(request) {
  return NextResponse.json(
    { error: "On-chain funding is unavailable: the Soroban escrow contract has not been deployed and configured." },
    { status: 503 },
  );
}
