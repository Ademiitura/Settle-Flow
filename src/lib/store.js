import { promises as fs } from "node:fs";
import { randomUUID } from "node:crypto";
import os from "node:os";
import path from "node:path";

const baseDir = process.env.VERCEL ? os.tmpdir() : process.cwd();
const dataFile = path.join(baseDir, ".data", "settleflow.json");

const initialData = {
  accounts: [],
  user: {
    name: "Amara Okafor",
    email: "treasury@okaforcapital.ng",
    phone: "+234 803 912 8490",
    role: "Enterprise Client",
  },
  settings: {
    ambiguityChecks: true,
    humanConfirmation: true,
    gracePeriod: "5",
  },
  contracts: [
    {
      id: "SF-NGR-2024-098",
      title: "Website Development & Design System Implementation",
      category: "Web & Mobile Development",
      client: "Amara Okafor",
      provider: "Kenechukwu Studio",
      amount: 850000,
      status: "Active Escrow",
      milestones: [
        { id: "m1", name: "Kickoff & System Architecture", amount: 340000, status: "Settled" },
        { id: "m2", name: "Design Delivery & Figma Specs", amount: 255000, status: "In Review" },
        { id: "m3", name: "Final Delivery & Deployment", amount: 255000, status: "Locked" },
      ],
    },
  ],
  transactions: [
    {
      id: "TX-81A47C",
      contractId: "SF-NGR-2024-098",
      type: "payout",
      amount: 340000,
      status: "Settled",
      createdAt: "2024-10-14T10:30:00Z",
    },
  ],
  notifications: [
    {
      id: "notification-m2",
      category: "action",
      title: "Milestone 2 Deliverables Submitted by Kenechukwu Studio",
      body: "Complete Responsive Figma Export + Staging Branch Deployment.",
      read: false,
    },
  ],
};

async function ensureStore() {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(initialData, null, 2), "utf8");
  }
}

export async function readStore() {
  await ensureStore();
  return JSON.parse(await fs.readFile(dataFile, "utf8"));
}

export async function writeStore(data) {
  await ensureStore();
  const temporaryFile = `${dataFile}.${randomUUID()}.tmp`;
  await fs.writeFile(temporaryFile, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(temporaryFile, dataFile);
  return data;
}
