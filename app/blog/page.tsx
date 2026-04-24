import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Blog | PragMD Billing Insights", "Healthcare RCM insights, denial prevention, AR tactics, and growth frameworks.", "/blog");

export default function BlogPage() {
  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">Insights</h1>
      <div className="mt-8 space-y-4">
        {[
          "How to reduce payer denials in specialty practices",
          "Credentialing bottlenecks that delay collections",
          "RCM KPI dashboard essentials for 2026"
        ].map((title) => (
          <article key={title} className="rounded-2xl bg-white p-6">
            <h2 className="text-xl font-semibold text-brand-primary">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">Educational content placeholder for SEO growth strategy.</p>
            <Link href="/contact" className="mt-2 inline-block text-sm font-semibold text-brand-secondary">Talk to an expert →</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
