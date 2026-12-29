import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Brand Story",
  description:
    "LUXIANO is more than just a brand — confidence, individuality, and unfiltered streetwear attitude.",
};

export default function BrandStoryPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="THE LUXIANO WORLD"
        title="NOT JUST WHAT YOU WEAR. WHO YOU ARE."
        description="Premium Style. Unfiltered Attitude. Built for a generation that doesn't follow the rules — it creates its own."
        breadcrumbs={[{ label: "Brand Story" }]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/story-portrait.jpg"
              alt="LUXIANO brand story editorial portrait placeholder"
              className="w-full border border-[#F0ECE5]/10 object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="h-[2px] w-12 bg-[#741E25]" />
            <h2 className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl">
              LUXIANO IS MORE THAN JUST A BRAND.
            </h2>
            <p className="text-base leading-relaxed text-[#F0ECE5]/85">
              It&apos;s about confidence, individuality, and finding your own
              fit. Rooted in Egyptian youth street culture, LUXIANO builds bold
              silhouettes designed to hold presence in real urban spaces.
            </p>
            <p className="text-sm leading-relaxed text-[#A5A19C]">
              Starting from relaxed men&apos;s pants and denim — Baggy,
              Straight, and Wide Leg — the LUXIANO digital flagship is crafted
              as an expandable fashion world ready for future seasonal capsules,
              campaigns, and creative collaborations.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="/shop"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                <span>Explore Lineup</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#F0ECE5]/25 px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:border-[#F0ECE5]"
              >
                <Instagram className="h-4 w-4" />
                <span>{siteConfig.social.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
