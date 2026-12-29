"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/collections";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedCollections() {
  const [primary, ...secondary] = collections;

  return (
    <section
      aria-labelledby="featured-collections-heading"
      className="border-t border-[#F0ECE5]/10 bg-[#0D0D0D] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-[#F0ECE5]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 h-[2px] w-12 bg-[#741E25]" aria-hidden="true" />
              <h2
                id="featured-collections-heading"
                className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl"
              >
                FEATURED COLLECTIONS
              </h2>
            </div>
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:text-[#A82C36]"
            >
              <span>All Collections</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Asymmetric Art-Directed Grid (not another 4-col product row) */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Link
            href={`/collections/${primary.slug}`}
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden border border-[#F0ECE5]/10 bg-[#171717] p-7 sm:min-h-[460px] lg:col-span-7 lg:p-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={primary.coverImage}
              alt={primary.coverAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/35 to-transparent" />
            <div className="relative z-10 max-w-lg">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                {primary.seasonTag}
              </span>
              <h3 className="display-slant mt-2 text-4xl text-[#F0ECE5] sm:text-5xl">
                {primary.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#F0ECE5]/80 sm:text-sm">
                {primary.tagline}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] group-hover:text-[#A82C36]">
                <span>Explore Collection</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {secondary.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden border border-[#F0ECE5]/10 bg-[#171717] p-6"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={col.coverImage}
                  alt={col.coverAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/45 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                    {col.seasonTag}
                  </span>
                  <h3 className="display-slant mt-1 text-3xl text-[#F0ECE5]">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A5A19C] group-hover:text-[#F0ECE5]/85">
                    {col.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
