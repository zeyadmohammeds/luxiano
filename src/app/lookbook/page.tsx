import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { lookbookEntries } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "LUXIANO editorial lookbook — urban concrete streetwear silhouettes with shop-the-look navigation.",
};

export default function LookbookPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="EDITORIAL ARCHIVE"
        title="LOOKBOOK."
        description="Urban concrete framing, relaxed denim proportions, and bold movement. Click any look to inspect the featured demo silhouette."
        badge="Visual Concept Placeholders"
        breadcrumbs={[{ label: "Lookbook" }]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {lookbookEntries.map((entry, idx) => (
            <article
              key={entry.id}
              className={`group flex flex-col border border-[#F0ECE5]/10 bg-[#121212] ${
                idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <Link
                href={`/product/${entry.productSlug}`}
                className={`relative block overflow-hidden bg-[#171717] ${
                  idx === 0 ? "aspect-[16/10]" : "aspect-[4/5]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={entry.image}
                  alt={entry.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-[#090909]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
                  {entry.lookNumber}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                    {entry.fitTag.replace("-", " ")} fit
                  </span>
                  <h2 className="display-headline mt-1.5 text-2xl text-[#F0ECE5]">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
                    {entry.stylingNote}
                  </p>
                </div>

                <Link
                  href={`/product/${entry.productSlug}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:text-[#A82C36]"
                >
                  <span>Shop This Silhouette</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </StoreShell>
  );
}
