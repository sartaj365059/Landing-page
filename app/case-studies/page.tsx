import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Case Studies | PragMD Billing", "Data-driven RCM outcomes for specialty and primary care practices.", "/case-studies");

export default function CaseStudiesPage() {
  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">Case Studies</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Cardiology Group", "32% denial reduction in 5 months"],
          ["Internal Medicine Network", "28% AR recovery uplift in 60 days"],
          ["Orthopedics Practice", "37% faster reimbursement cycle"],
        ].map(([name, result]) => (
          <article key={name} className="rounded-2xl bg-white p-6">
            <h2 className="font-semibold text-brand-primary">{name}</h2>
            <p className="mt-2 text-sm text-slate-600">{result}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">Results vary by practice size and payer mix.</p>
    </main>
  );
}
