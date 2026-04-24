import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-brand-primary">PragMD Billing</p>
          <p className="mt-3 text-sm text-slate-600">
            HIPAA-compliant RCM growth platform for US practices. Secure handling of PHI and industry-standard safeguards.
          </p>
        </div>
        <div className="space-y-2 text-sm text-slate-700">
          <Link href="/services" className="block">Services</Link>
          <Link href="/pricing" className="block">Pricing</Link>
          <Link href="/case-studies" className="block">Case Studies</Link>
          <Link href="/book-demo" className="block">Book Demo</Link>
        </div>
        <div className="text-sm text-slate-700">
          <p className="font-medium">Results vary by practice size and payer mix.</p>
          <p className="mt-2">Nationwide coverage across the United States.</p>
        </div>
      </div>
    </footer>
  );
}
