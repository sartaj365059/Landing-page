import Link from "next/link";

export function StickyAuditCta() {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[95%] -translate-x-1/2 rounded-2xl border border-brand-secondary/20 bg-white/95 p-3 shadow-glass md:w-auto">
      <div className="flex items-center gap-3">
        <p className="hidden text-sm text-slate-700 md:block">Stop revenue leakage. Get a free audit in 24 hours.</p>
        <Link href="/book-demo" className="rounded-xl bg-brand-secondary px-4 py-2 text-sm font-semibold text-white">
          Book Free Revenue Audit
        </Link>
      </div>
    </div>
  );
}
