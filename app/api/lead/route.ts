import { NextResponse } from "next/server";
import { saveLead, getLeads } from "@/lib/leads";
import { Lead } from "@/lib/types";

export async function POST(req: Request) {
  const data = await req.json();
  const lead: Lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: data.name,
    email: data.email,
    phone: data.phone,
    practiceType: data.practiceType,
    claimVolume: data.claimVolume,
    painPoints: data.painPoints || [],
    message: data.message,
    calendarPreference: data.calendarPreference
  };

  await saveLead(lead);
  return NextResponse.json({ ok: true, leadId: lead.id });
}

export async function GET() {
  const leads = await getLeads();
  return NextResponse.json({ leads });
}
