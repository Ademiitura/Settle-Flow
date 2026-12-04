import { NextResponse } from "next/server";
import { getAuthenticatedAccount, unauthorized } from "@/lib/api-auth";

export async function GET(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  return NextResponse.json({
    user: { id: account.id, name: account.name, email: account.email, role: account.role },
  });
}
