import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "LUXIANO storefront terms of use and preview disclaimer.",
};

export default function TermsPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="LEGAL"
        title="TERMS OF SERVICE."
        description="Usage terms and preview catalog disclosures for the LUXIANO digital flagship."
        breadcrumbs={[{ label: "Terms of Service" }]}
      />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#A5A19C] sm:px-6">
        <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
            1. Demo Storefront Disclaimer
          </h2>
          <p className="mt-2">
            Sample product titles, EGP prices, sizing options, and temporary
            editorial imagery shown during frontend preview do not constitute a
            binding commercial offer or representation of live inventory.
          </p>
        </div>
        <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
            2. Commercial Launch Terms
          </h2>
          <p className="mt-2">
            Binding purchase terms, return timelines, and payment conditions
            will be finalized and published by LUXIANO upon connecting live
            commerce operations.
          </p>
        </div>
      </section>
    </StoreShell>
  );
}
