import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) return {};
  return buildMetadata(`${service.name} | PragMD Billing`, service.summary, `/services/${service.slug}`);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) notFound();

  return (
    <main className="section-wrap">
      <h1 className="text-4xl font-bold text-brand-primary">{service.name}</h1>
      <p className="mt-3 max-w-3xl text-slate-600">{service.summary}</p>
      <div className="mt-6 rounded-2xl bg-white p-6">
        <h2 className="text-lg font-semibold text-brand-primary">Expected outcomes</h2>
        <ul className="mt-3 list-disc pl-5 text-slate-700">
          {service.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </div>
      <Link href="/book-demo" className="mt-6 inline-flex rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white">
        Book Free Revenue Audit
      </Link>
    </main>
  );
}
