import Link from "next/link";
import { MotionFade } from "@/components/motion-fade";
import { LeadForm } from "@/components/lead-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "PragMD Billing | Revenue Cycle Growth for Medical Practices",
  "Increase collections, reduce denials, and accelerate reimbursements with a SaaS-style healthcare RCM platform.",
  "/"
);

const stats = [
  "Up to 35% reduction in claim denials",
  "20-40% faster reimbursement cycles",
  "Improved AR recovery in 60 days"
];

export default function HomePage() {
  return (
    <main>
      <section className="section-wrap grid items-center gap-10 md:grid-cols-2">
        <MotionFade>
          <p className="inline-flex rounded-full bg-brand-secondary/10 px-3 py-1 text-xs font-semibold text-brand-secondary">HIPAA-compliant RCM workflows</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-primary md:text-6xl">
            Stop revenue leakage and scale collections with confidence.
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            PragMD Billing helps small to mid-size US practices increase collections, reduce denials, and streamline billing operations.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/book-demo" className="rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white">Book Free Revenue Audit</Link>
            <Link href="/services" className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">Explore Services</Link>
          </div>
        </MotionFade>
        <LeadForm />
      </section>

      <section className="section-wrap">
        <h2 className="text-3xl font-bold text-brand-primary">Why Practices Lose Revenue</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            "Denied claims due to preventable coding or documentation gaps",
            "A/R aging past 30-90 days from inconsistent payer follow-up",
            "Credentialing and staffing bottlenecks that delay cash flow"
          ].map((item) => (
            <MotionFade key={item}>
              <article className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-slate-700">{item}</p>
              </article>
            </MotionFade>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <h2 className="text-3xl font-bold text-brand-primary">Before vs After PragMD</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <h3 className="font-semibold text-red-800">Before</h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm text-red-700">
              <li>High denials and unpredictable reimbursements</li>
              <li>Overloaded internal billing teams</li>
              <li>Slow onboarding of new providers</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="font-semibold text-emerald-800">After</h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm text-emerald-700">
              <li>Proactive denial prevention and clean claims</li>
              <li>Improved collections and reduced AR days</li>
              <li>Scalable operations for multi-location growth</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <h2 className="text-3xl font-bold text-brand-primary">Performance indicators</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat} className="glass rounded-2xl p-6 text-lg font-semibold text-brand-primary shadow-glass">{stat}</div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">Results vary by practice size and payer mix.</p>
      </section>

      <section className="section-wrap">
        <h2 className="text-3xl font-bold text-brand-primary">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {[
            ["How is pricing structured?", "We offer tiered plans based on monthly claim volume and service scope."],
            ["How fast can we onboard?", "Most practices can launch in 2-4 weeks depending on payer and EMR readiness."],
            ["Do you support multiple insurers?", "Yes, we support broad commercial and government payer workflows across the US."]
          ].map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-white p-5">
              <summary className="cursor-pointer font-semibold text-brand-primary">{q}</summary>
              <p className="mt-3 text-sm text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HealthcareService",
            name: "PragMD Billing",
            areaServed: "United States",
            description: "Healthcare revenue cycle management services for medical practices.",
            serviceType: "Medical Billing and Revenue Cycle Management"
          })
        }}
      />
    </main>
  );
}
