import { NextResponse } from "next/server";
import { Resend } from "resend";

const sender = process.env.RESEND_FROM || "PragMD Billing <onboarding@resend.dev>";
const recipient = process.env.LEAD_NOTIFICATION_EMAIL || "sartaj365059@gmail.com";

export async function POST(req: Request) {
  const data = await req.json();
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ ok: true, skipped: "No RESEND_API_KEY configured" });
  }

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: sender,
    to: [data.email],
    subject: "PragMD Billing | Revenue Audit Request Received",
    html: `<p>Hi ${data.name}, thanks for requesting your free revenue audit. Our team will contact you shortly.</p>`
  });

  await resend.emails.send({
    from: sender,
    to: [recipient],
    subject: "New PragMD Lead",
    html: `<p><strong>${data.name}</strong> (${data.email}) from ${data.practiceType} submitted a lead form.</p>`
  });

  return NextResponse.json({ ok: true });
}
