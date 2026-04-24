import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Pricing | PragMD Billing", "SaaS-style tiered pricing aligned to claim volume and RCM complexity.", "/pricing");

export default function PricingPage() {
  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">Pricing Packages</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Growth", "1,000-5,000 claims/mo", "Core billing + denial management"],
          ["Scale", "5,001-15,000 claims/mo", "Adds AR recovery + credentialing"],
          ["Enterprise", "15,001-50,000 claims/mo", "Full RCM + contract optimization"]
        ].map(([tier, range, details]) => (
          <div key={tier} className="rounded-2xl bg-white p-6">
            <p className="text-sm text-brand-secondary">{range}</p>
            <h2 className="mt-2 text-xl font-semibold text-brand-primary">{tier}</h2>
            <p className="mt-2 text-sm text-slate-600">{details}</p>
            <Link href="/book-demo" className="mt-5 inline-flex rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white">Request Quote</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
