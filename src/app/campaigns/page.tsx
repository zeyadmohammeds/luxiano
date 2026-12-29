import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { campaigns } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Campaigns",
  description:
    "LUXIANO visual campaigns — OWN THE FIT and NOT JUST WHAT YOU WEAR. WHO YOU ARE.",
};

export default function CampaignsPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="BRAND WORLDS"
        title="CAMPAIGNS."
        description="Visual manifestos defining the LUXIANO attitude — high-contrast street photography, bold proportions, and disciplined burgundy accents."
        breadcrumbs={[{ label: "Campaigns" }]}
      />

      <section className="mx-auto max-w-[1440px] space-y-10 px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        {campaigns.map((camp) => (
          <Link
            key={camp.id}
            href={`/campaigns/${camp.slug}`}
            className="group relative block overflow-hidden border border-[#F0ECE5]/12 bg-[#121212]"
          >
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={camp.heroImage}
                alt={camp.heroAlt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/92 via-[#090909]/65 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#A82C36]">
                  {camp.subtitle}
                </span>
                <h2 className="display-slant mt-2 max-w-2xl text-4xl text-[#F0ECE5] sm:text-6xl">
                  {camp.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm text-[#F0ECE5]/80">
                  {camp.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] group-hover:text-[#A82C36]">
                  <span>Enter Campaign</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </StoreShell>
  );
}
