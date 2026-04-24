import fs from "node:fs/promises";
import path from "node:path";
import { Lead } from "./types";

const filePath = path.join(process.cwd(), "storage", "leads.json");

async function ensureFile() {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
  }
}

export async function saveLead(lead: Lead) {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  const leads = JSON.parse(raw) as Lead[];
  leads.unshift(lead);
  await fs.writeFile(filePath, JSON.stringify(leads, null, 2), "utf8");
  return lead;
}

export async function getLeads() {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as Lead[];
}
