import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About LUXIANO",
  description:
    "About LUXIANO — Egyptian streetwear fashion label built on bold silhouettes and authentic urban culture.",
};

export default function AboutPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="ABOUT THE LABEL"
        title="PREMIUM STYLE. UNFILTERED ATTITUDE."
        description="Bold streetwear meets disciplined visual craft. LUXIANO is designed for youth culture that values silhouette, individuality, and authentic street energy."
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Bold Streetwear",
              body: "Silhouette-first design anchored in relaxed Baggy, Straight, and Wide Leg proportions.",
            },
            {
              title: "Urban Culture",
              body: "Grounded in real streets, raw concrete textures, and authentic everyday outfits rather than sterile studio clichés.",
            },
            {
              title: "Built to Expand",
              body: "Structured as a complete fashion label ready to grow beyond denim into future seasonal drops and capsules.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="border border-[#F0ECE5]/10 bg-[#121212] p-7"
            >
              <div className="mb-3 h-[2px] w-10 bg-[#741E25]" />
              <h2 className="display-headline text-2xl text-[#F0ECE5]">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A19C]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/brand-story"
            className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            <span>Read Brand Story</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/campaigns"
            className="inline-flex min-h-[48px] items-center border border-[#F0ECE5]/25 px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:border-[#F0ECE5]"
          >
            View Campaigns
          </Link>
        </div>
      </section>
    </StoreShell>
  );
}
