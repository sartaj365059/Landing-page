import Link from "next/link";
import { services } from "@/lib/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("RCM Services | PragMD Billing", "Explore PragMD Billing's full healthcare RCM service suite.", "/services");

export default function ServicesPage() {
  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">Services Hub</h1>
      <p className="mt-3 text-slate-600">Interactive RCM capabilities designed for 1,000-50,000 claims/month practices.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.slug} className="rounded-2xl bg-white p-6">
            <h2 className="text-xl font-semibold text-brand-primary">{service.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{service.summary}</p>
            <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
              {service.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <Link href={`/services/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-secondary">View service →</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
