import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "LUXIANO storefront privacy notice and local browser preview disclosure.",
};

export default function PrivacyPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="LEGAL"
        title="PRIVACY POLICY."
        description="Transparent data handling notice for the LUXIANO digital storefront preview."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#A5A19C] sm:px-6">
        <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
            1. Frontend Preview Mode
          </h2>
          <p className="mt-2">
            During this frontend preview phase, shopping bag items, wishlist
            selections, recent searches, and sample addresses are stored locally
            in your browser&apos;s <code className="text-[#F0ECE5]">localStorage</code>{" "}
            and are not transmitted to an external server or third-party tracker.
          </p>
        </div>
        <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
            2. Production Privacy Notice
          </h2>
          <p className="mt-2">
            Final legal privacy terms covering account authentication, courier
            data sharing, and Egyptian consumer protection compliance will be
            reviewed and published by LUXIANO before accepting live orders.
          </p>
        </div>
      </section>
    </StoreShell>
  );
}
