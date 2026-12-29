"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fitCategories } from "@/data/categories";
import { cn } from "@/lib/utils";

const FIT_TELEMETRY: Record<
  string,
  { thigh: number; knee: number; hem: number; code: string; stance: string }
> = {
  baggy: {
    thigh: 92,
    knee: 88,
    hem: 82,
    code: "01",
    stance: "Stacked break over chunky or low-top sneakers",
  },
  straight: {
    thigh: 64,
    knee: 62,
    hem: 60,
    code: "02",
    stance: "Clean vertical column built for daily versatility",
  },
  "wide-leg": {
    thigh: 88,
    knee: 94,
    hem: 98,
    code: "03",
    stance: "Uninterrupted architectural flow from hip to hem",
  },
};

/**
 * Advanced Fixed / Sticky Scrollytelling Showcase.
 * Left photography stage stays pinned (`lg:sticky lg:top-24`) while the right
 * chapters scroll through each LUXIANO silhouette with live telemetry bars.
 */
export function StickyFitShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    chapterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIdx(idx);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const activeFit = fitCategories[activeIdx] ?? fitCategories[0];
  const telemetry = FIT_TELEMETRY[activeFit.slug] ?? FIT_TELEMETRY.baggy;

  return (
    <section
      id="fit-architecture"
      dir="ltr"
      aria-labelledby="fit-architecture-heading"
      className="relative border-b border-[#F0ECE5]/10 bg-[#0B0B0B] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Compact Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-[#F0ECE5]/10 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#741E25]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#A82C36]">
                PINNED SILHOUETTE STUDY
              </span>
            </div>
            <h2
              id="fit-architecture-heading"
              className="display-slant text-3xl text-[#F0ECE5] sm:text-5xl"
            >
              ENGINEERED PROPORTION.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {fitCategories.map((cat, idx) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  chapterRefs.current[idx]?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }}
                className={cn(
                  "px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors",
                  idx === activeIdx
                    ? "bg-[#741E25] text-[#F0ECE5]"
                    : "border border-[#F0ECE5]/12 bg-[#141414] text-[#A5A19C] hover:text-[#F0ECE5]"
                )}
              >
                0{idx + 1} · {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Split Stage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Fixed / Sticky Editorial Visual Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/4.3] overflow-hidden border border-[#F0ECE5]/12 bg-[#171717]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFit.slug}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeFit.image}
                    alt={activeFit.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/15 to-transparent"
              />

              {/* Top-left Live Chapter Pill */}
              <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#F0ECE5]/20 bg-[#090909]/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#741E25]" />
                <span>
                  {telemetry.code} / 0{fitCategories.length} — {activeFit.shortTitle}
                </span>
              </div>

              {/* Bottom Telemetry HUD inside Fixed Stage */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[11px] font-medium text-[#F0ECE5]/85">
                  {telemetry.stance}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[#F0ECE5]/15 pt-4">
                  {[
                    { label: "Thigh Volume", val: telemetry.thigh },
                    { label: "Knee Ease", val: telemetry.knee },
                    { label: "Hem Opening", val: telemetry.hem },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                        <span>{metric.label}</span>
                      </div>
                      <div className="mt-1.5 h-1 w-full bg-[#F0ECE5]/15">
                        <motion.div
                          initial={false}
                          animate={{ width: `${metric.val}%` }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-[#741E25]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Scrollable Editorial Chapters */}
          <div className="space-y-6 lg:col-span-6 lg:space-y-10">
            {fitCategories.map((cat, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "cursor-pointer border p-6 transition-all duration-300 sm:p-8 lg:min-h-[260px]",
                    isActive
                      ? "border-[#741E25] bg-[#141011] shadow-[0_16px_44px_rgba(0,0,0,0.5)]"
                      : "border-[#F0ECE5]/10 bg-[#111111] opacity-70 hover:opacity-100"
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#A82C36]">
                      0{idx + 1} / SILHOUETTE
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 transition-colors",
                        isActive ? "bg-[#741E25]" : "bg-[#F0ECE5]/20"
                      )}
                    />
                  </div>

                  <h3 className="display-slant mt-3 text-3xl text-[#F0ECE5] sm:text-4xl">
                    {cat.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A5A19C]">
                    {cat.editorialIntro}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#F0ECE5]/10 pt-4 text-xs text-[#F0ECE5]/85">
                    {cat.silhouettePoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="h-1 w-3 bg-[#741E25]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-4">
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="group inline-flex items-center gap-2 bg-[#741E25] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                    >
                      <span>Shop {cat.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/style-guide"
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5A19C] hover:text-[#F0ECE5]"
                    >
                      Compare Fits →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
