"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { fitCategories } from "@/data/categories";
import { demoProducts } from "@/data/products";
import type { FitSlug } from "@/types/store";
import { ProductCard } from "@/components/products/ProductCard";
import { FitCompareSlider } from "@/components/editorial/FitCompareSlider";
import { cn } from "@/lib/utils";

export function StyleGuideClient() {
  const [drapePref, setDrapePref] = useState<"stacked" | "clean" | "bold">(
    "stacked"
  );
  const [styleMood, setStyleMood] = useState<"street" | "minimal" | "editorial">(
    "street"
  );
  const [usualSize, setUsualSize] = useState("32");

  const recommendedFit: FitSlug = useMemo(() => {
    if (drapePref === "bold" || styleMood === "editorial") return "wide-leg";
    if (drapePref === "clean" && styleMood === "minimal") return "straight";
    return "baggy";
  }, [drapePref, styleMood]);

  const matchedCategory =
    fitCategories.find((c) => c.slug === recommendedFit) ?? fitCategories[0];

  const matchingProducts = useMemo(
    () => demoProducts.filter((p) => p.fit === recommendedFit),
    [recommendedFit]
  );

  return (
    <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Draggable Split Silhouette Comparator */}
      <FitCompareSlider />

      {/* Interactive Find Your Fit Discovery Tool */}
      <section className="border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5]/10 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
              FIT SELECTOR
            </p>
            <h2 className="display-slant mt-2 text-4xl text-[#F0ECE5]">
              FIND YOUR FIT.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A5A19C]">
            Transparent silhouette guidance based on how you like pants to move
            and pair with sneakers — not an automated body-measurement guess.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
                1. Preferred Leg Drape Over Footwear
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: "stacked" as const, title: "Generous Stack", note: "Heavy break over sneakers" },
                  { id: "clean" as const, title: "Clean Vertical", note: "Structured everyday drop" },
                  { id: "bold" as const, title: "Full Wide Column", note: "Maximum architectural volume" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDrapePref(opt.id)}
                    className={cn(
                      "border p-4 text-left transition-colors",
                      drapePref === opt.id
                        ? "border-[#741E25] bg-[#481319]/30"
                        : "border-[#F0ECE5]/12 bg-[#0D0D0D] hover:border-[#F0ECE5]/30"
                    )}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                      {opt.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A5A19C]">{opt.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
                2. Everyday Styling Direction
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: "street" as const, title: "Boxy Streetwear", note: "Oversized tees & hoodies" },
                  { id: "minimal" as const, title: "Clean Monochrome", note: "Sharp everyday layers" },
                  { id: "editorial" as const, title: "Bold Statement", note: "High-fashion proportions" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStyleMood(opt.id)}
                    className={cn(
                      "border p-4 text-left transition-colors",
                      styleMood === opt.id
                        ? "border-[#741E25] bg-[#481319]/30"
                        : "border-[#F0ECE5]/12 bg-[#0D0D0D] hover:border-[#F0ECE5]/30"
                    )}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                      {opt.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A5A19C]">{opt.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
                3. Your Usual Waist Reference (Sample)
              </p>
              <div className="flex flex-wrap gap-2">
                {["30", "32", "34", "36"].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setUsualSize(sz)}
                    className={cn(
                      "min-h-[42px] w-16 border text-xs font-bold",
                      usualSize === sz
                        ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                        : "border-[#F0ECE5]/15 bg-[#0D0D0D] text-[#A5A19C]"
                    )}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Transparent Recommendation Panel */}
          <div className="flex flex-col justify-between border border-[#741E25]/60 bg-[#0C0C0C] p-6 lg:col-span-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                Suggested Silhouette Direction
              </span>
              <h3 className="display-slant mt-2 text-4xl text-[#F0ECE5]">
                {matchedCategory.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                {matchedCategory.editorialIntro}
              </p>
              <p className="mt-4 flex items-start gap-2 border-t border-[#F0ECE5]/10 pt-4 text-[11px] text-[#A5A19C]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
                <span>
                  Starting point: explore size {usualSize} once official garment
                  cm tables publish at launch.
                </span>
              </p>
            </div>

            <Link
              href={`/categories/${matchedCategory.slug}`}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
            >
              <span>Browse {matchedCategory.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Side-by-Side Fit Comparison */}
      <section>
        <h2 className="display-slant mb-6 text-3xl text-[#F0ECE5] sm:text-4xl">
          SILHOUETTE COMPARISON
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {fitCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col border border-[#F0ECE5]/10 bg-[#121212]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="display-headline text-2xl text-[#F0ECE5]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
                    {cat.editorialIntro}
                  </p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-4 text-xs text-[#F0ECE5]/85">
                    {cat.silhouettePoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A82C36] hover:text-[#F0ECE5]"
                >
                  <span>Shop {cat.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Matched Demo Pieces */}
      <section className="border-t border-[#F0ECE5]/10 pt-12">
        <h2 className="display-slant mb-8 text-3xl text-[#F0ECE5]">
          MATCHED DEMO PIECES — {matchedCategory.title}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {matchingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
