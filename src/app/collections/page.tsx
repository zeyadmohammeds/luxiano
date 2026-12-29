import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { collections } from "@/data/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Curated LUXIANO streetwear collections built around urban architecture, bold silhouettes, and raw denim textures.",
};

export default function CollectionsPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="CURATED WORLDS"
        title="COLLECTIONS."
        description="Each LUXIANO collection pairs focused silhouettes with raw architectural photography. Built to scale seamlessly as future apparel categories launch."
        badge="Preview Collections"
        breadcrumbs={[{ label: "Collections" }]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="space-y-8">
          {collections.map((col, idx) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group grid grid-cols-1 overflow-hidden border border-[#F0ECE5]/12 bg-[#121212] transition-colors hover:border-[#741E25] lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden bg-[#171717] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={col.coverImage}
                  alt={col.coverAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                  {col.seasonTag}
                </span>
                <h2 className="display-slant mt-3 text-4xl text-[#F0ECE5] sm:text-5xl">
                  {col.title}
                </h2>
                <p className="mt-3 text-sm font-medium text-[#F0ECE5]/90">
                  {col.tagline}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                  {col.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] group-hover:text-[#A82C36]">
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StoreShell>
  );
}
