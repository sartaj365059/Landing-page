import { buildMetadata } from "@/lib/metadata";
import { LeadForm } from "@/components/lead-form";

export const metadata = buildMetadata("Contact PragMD Billing", "Get in touch to discuss billing, denials, AR recovery, and credentialing support.", "/contact");

export default function ContactPage() {
  return (
    <main className="section-wrap grid gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold text-brand-primary">Contact our RCM team</h1>
        <p className="mt-3 text-slate-600">Use the form to request a consultation, pricing estimate, or free revenue audit.</p>
        <p className="mt-4 text-sm text-slate-700">Internal notifications: {process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sartaj365059@gmail.com"}</p>
      </div>
      <LeadForm />
    </main>
  );
}
