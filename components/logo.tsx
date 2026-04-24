import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold text-brand-primary">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-secondary/20 text-brand-secondary">✚</span>
      <span>PragMD Billing</span>
    </Link>
  );
}
