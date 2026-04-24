import { LeadForm } from "@/components/lead-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Book a Free Revenue Audit | PragMD Billing", "Start your free healthcare revenue audit with PragMD Billing.", "/book-demo");

export default function BookDemoPage() {
  return (
    <main className="section-wrap grid gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold text-brand-primary">Book your free revenue audit</h1>
        <p className="mt-3 text-slate-600">Tell us about your practice, claim volume, and pain points. We'll return an action plan with immediate opportunities.</p>
        <a
          href={process.env.NEXT_PUBLIC_CALENDAR_URL || "https://cal.com"}
          target="_blank"
          className="mt-6 inline-flex rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold"
        >
          Or schedule via calendar
        </a>
      </div>
      <LeadForm />
    </main>
  );
}
