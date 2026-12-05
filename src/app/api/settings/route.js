import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import { getAuthenticatedAccount, unauthorized, requireSameOrigin, badOrigin } from "@/lib/api-auth";

const DEFAULT_SETTINGS = { ambiguityChecks: true, humanConfirmation: true, gracePeriod: "5" };

export async function GET(request) {
  const account = await getAuthenticatedAccount(request);
  if (!account) return unauthorized();
  const store = await readStore();
  const profile = (store.profilesByAccount || {})[account.id] || {};
  const settings = (store.settingsByAccount || {})[account.id] || DEFAULT_SETTINGS;
  return NextResponse.json({
    user: { id: account.id, name: account.name, email: account.email, role: account.role, phone: profile.phone || "" },
    settings,
  });
}

export async function PUT(request) {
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
  if (Object.hasOwn(body, "user") && (!body.user || typeof body.user !== "object" || Array.isArray(body.user))) {
    return NextResponse.json({ error: "user must be a non-null JSON object." }, { status: 400 });
  }
  if (body.user && Object.hasOwn(body.user, "email")) return NextResponse.json({ error: "Account email cannot be changed from settings." }, { status: 400 });
  if (Object.hasOwn(body, "settings") && (!body.settings || typeof body.settings !== "object" || Array.isArray(body.settings))) {
    return NextResponse.json({ error: "settings must be a non-null JSON object." }, { status: 400 });
  }

  const profilePatch = {};
  if (body.user && Object.hasOwn(body.user, "phone")) {
    if (typeof body.user.phone !== "string" || body.user.phone.trim().length > 40) {
      return NextResponse.json({ error: "Phone must be a string up to 40 characters." }, { status: 400 });
    }
    profilePatch.phone = body.user.phone.trim();
  }

  const settingsPatch = {};
  if (body.settings && typeof body.settings === "object" && !Array.isArray(body.settings)) {
    if (Object.hasOwn(body.settings, "ambiguityChecks")) {
      if (typeof body.settings.ambiguityChecks !== "boolean") return NextResponse.json({ error: "ambiguityChecks must be boolean." }, { status: 400 });
      settingsPatch.ambiguityChecks = body.settings.ambiguityChecks;
    }
    if (Object.hasOwn(body.settings, "humanConfirmation")) {
      if (typeof body.settings.humanConfirmation !== "boolean") return NextResponse.json({ error: "humanConfirmation must be boolean." }, { status: 400 });
      settingsPatch.humanConfirmation = body.settings.humanConfirmation;
    }
    if (Object.hasOwn(body.settings, "gracePeriod")) {
      if (!["1", "3", "5", "7", "14"].includes(String(body.settings.gracePeriod))) return NextResponse.json({ error: "gracePeriod is invalid." }, { status: 400 });
      settingsPatch.gracePeriod = String(body.settings.gracePeriod);
    }
  }

  const store = await readStore();
  store.profilesByAccount ||= {};
  store.settingsByAccount ||= {};
  store.profilesByAccount[account.id] = { ...(store.profilesByAccount[account.id] || {}), ...profilePatch };
  store.settingsByAccount[account.id] = { ...DEFAULT_SETTINGS, ...(store.settingsByAccount[account.id] || {}), ...settingsPatch };
  await writeStore(store);

  return NextResponse.json({
    user: { id: account.id, name: account.name, email: account.email, role: account.role, phone: store.profilesByAccount[account.id].phone || "" },
    settings: store.settingsByAccount[account.id],
  });
}
