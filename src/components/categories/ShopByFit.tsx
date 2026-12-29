"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fitCategories } from "@/data/categories";
import { Reveal } from "@/components/ui/Reveal";

export function ShopByFit() {
  return (
    <section
      id="shop-by-fit"
      aria-label="Shop by Fit"
      className="relative w-full border-y border-[#F0ECE5]/10 bg-[#090909]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 divide-y divide-[#F0ECE5]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {fitCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.08} y={16}>
              <Link
                href={`/categories/${category.slug}`}
                className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden bg-[#171717] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#741E25] md:aspect-[4/4.3] lg:aspect-[16/13]"
              >
                  {/* Full-bleed Editorial Photography */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={category.image}
                    alt={category.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                  />

                  {/* Moody Street Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/35 to-transparent transition-opacity duration-300 group-hover:opacity-90"
                  />

                  {/* Subtle Top Accent Bar on Hover */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[3px] w-0 bg-[#741E25] transition-all duration-300 group-hover:w-full"
                  />

                  {/* Panel Typography & Navigation Action */}
                  <div className="relative z-10 flex w-full items-end justify-between gap-4 p-6 sm:p-7 lg:p-8">
                    <div>
                      <h2 className="display-slant text-3xl text-[#F0ECE5] transition-colors group-hover:text-white sm:text-4xl lg:text-[2.65rem]">
                        {category.title}
                      </h2>
                      <p className="mt-2 max-w-[240px] text-xs font-medium leading-relaxed text-[#A5A19C] transition-colors group-hover:text-[#F0ECE5]/85">
                        {category.subtitle}
                      </p>
                    </div>

                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F0ECE5]/25 bg-[#090909]/55 text-[#F0ECE5] transition-all duration-300 group-hover:border-[#741E25] group-hover:bg-[#741E25]">
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
