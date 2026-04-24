import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { StickyAuditCta } from "@/components/sticky-audit-cta";
import { siteUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "PragMD Billing | Healthcare RCM Growth Platform",
  description: "Increase collections, reduce denials, and streamline billing operations with a HIPAA-compliant RCM partner.",
  metadataBase: new URL(siteUrl)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
        <StickyAuditCta />
      </body>
    </html>
  );
}
