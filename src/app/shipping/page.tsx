import type { Metadata } from "next";
import { Info } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { policyDocuments } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "LUXIANO Egypt nationwide shipping configuration and guidance.",
};

export default function ShippingPage() {
  const doc = policyDocuments.shipping;
  return (
    <StoreShell>
      <PageHeader
        eyebrow="DELIVERY"
        title="SHIPPING POLICY."
        description={doc.subtitle}
        breadcrumbs={[{ label: "Shipping Policy" }]}
      />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6">
        <div className="flex items-start gap-3 border border-[#741E25]/50 bg-[#481319]/20 p-5 text-xs leading-relaxed text-[#F0ECE5]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A82C36]" />
          <span>{doc.note}</span>
        </div>
        {doc.items.map((item) => (
          <div
            key={item.heading}
            className="border border-[#F0ECE5]/10 bg-[#121212] p-6"
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
              {item.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A5A19C]">
              {item.body}
            </p>
          </div>
        ))}
      </section>
    </StoreShell>
  );
}
