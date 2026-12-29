"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { demoProducts } from "@/data/products";
import type { FitSlug } from "@/types/store";
import { ProductCard } from "@/components/products/ProductCard";
import { useStore } from "@/components/layout/StoreProvider";
import { cn } from "@/lib/utils";

const filterTabs: Array<{ label: string; value: FitSlug | "all" }> = [
  { label: "All", value: "all" },
  { label: "Baggy", value: "baggy" },
  { label: "Straight", value: "straight" },
  { label: "Wide Leg", value: "wide-leg" },
];

export function NewArrivals() {
  const { activeFit, setActiveFit } = useStore();
  const [showAll, setShowAll] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeFit === "all") return demoProducts;
    return demoProducts.filter((p) => p.fit === activeFit);
  }, [activeFit]);

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 4);

  const hasMore = filteredProducts.length > 4;

  return (
    <section
      id="new-arrivals"
      dir="ltr"
      aria-labelledby="new-arrivals-heading"
      className="scroll-mt-20 bg-[#090909] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col gap-5 border-b border-[#F0ECE5]/10 pb-5 md:flex-row md:items-end md:justify-between">
          <h2
            id="new-arrivals-heading"
            className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl"
          >
            NEW ARRIVALS
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
            {/* Editorial Underline Filter Tabs */}
            <div
              className="flex items-center gap-6"
              role="tablist"
              aria-label="Filter arrivals by fit"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFit === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFit(tab.value);
                      setShowAll(false);
                    }}
                    className={cn(
                      "relative pb-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                      isActive
                        ? "text-[#F0ECE5]"
                        : "text-[#A5A19C] hover:text-[#F0ECE5]"
                    )}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="arrivals-tab-line"
                        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#741E25]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <Link
              href="/shop"
              className="group hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:text-[#A82C36] lg:inline-flex"
            >
              <span>Shop All</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 4-Col Desktop / 2-Col Mobile Product Grid */}
        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Restrained Bottom Actions */}
        <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[46px] items-center border border-[#F0ECE5]/20 px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:border-[#F0ECE5] active:scale-[0.98]"
            >
              {showAll
                ? "Show Less"
                : `Load More (${filteredProducts.length - 4})`}
            </button>
          )}
          <Link
            href="/shop"
            className="group inline-flex min-h-[46px] items-center gap-3 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D] active:scale-[0.98]"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
