import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "About PragMD Billing",
  "Meet the team behind PragMD Billing and our healthcare-first RCM methodology.",
  "/about"
);

export default function AboutPage() {
  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">Built for clinical teams that need enterprise-grade billing outcomes.</h1>
      <p className="mt-4 max-w-3xl text-slate-600">
        PragMD Billing combines healthcare operations expertise and SaaS-like process execution to support specialty clinics,
        primary care groups, and multi-location outpatient organizations nationwide.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          "10+ years RCM operations experience (placeholder)",
          "HIPAA-compliant process controls",
          "US-wide payer and specialty workflow coverage"
        ].map((item) => (
          <div key={item} className="rounded-2xl bg-white p-6">{item}</div>
        ))}
      </div>
    </main>
  );
}
