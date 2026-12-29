"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus, ShoppingBag, X } from "lucide-react";
import { demoProducts } from "@/data/products";
import { formatEgp } from "@/lib/format";
import { useStore } from "@/components/layout/StoreProvider";
import { cn } from "@/lib/utils";

interface EditorialLook {
  id: string;
  number: string;
  title: string;
  location: string;
  note: string;
  image: string;
  alt: string;
  productSlug: string;
  pinPosition: { top: string; left: string };
}

const EDITORIAL_LOOKS: EditorialLook[] = [
  {
    id: "ed-01",
    number: "01",
    title: "CONCRETE BAGGY",
    location: "BAGGY SILHOUETTE",
    note: "Generous thigh volume built to stack naturally over low-top or chunky sneakers. Paired with a relaxed heavyweight matte tee.",
    image: "/images/fit-baggy.jpg",
    alt: "Editorial look 01 — charcoal washed baggy denim",
    productSlug: "demo-baggy-denim-charcoal",
    pinPosition: { top: "54%", left: "52%" },
  },
  {
    id: "ed-02",
    number: "02",
    title: "STAIRWELL STRAIGHT",
    location: "STRAIGHT SILHOUETTE",
    note: "Structured ease from hip to hem with an understated vertical column. Built for daily rotation across seasons.",
    image: "/images/fit-straight.jpg",
    alt: "Editorial look 02 — vintage blue straight leg denim",
    productSlug: "demo-straight-denim-vintage-blue",
    pinPosition: { top: "50%", left: "48%" },
  },
  {
    id: "ed-03",
    number: "03",
    title: "ARCHITECTURAL WIDE",
    location: "WIDE LEG SILHOUETTE",
    note: "Full uninterrupted leg width in warm ecru twill. High-contrast proportion engineered to anchor dark monochrome layers.",
    image: "/images/fit-wide.jpg",
    alt: "Editorial look 03 — warm ecru wide leg pants",
    productSlug: "demo-wide-leg-sand-twill",
    pinPosition: { top: "52%", left: "55%" },
  },
];

/**
 * Pinned Shop-the-Look Editorial Scrollytelling.
 * Left lookbook stage stays fixed while right chapters scroll, with interactive
 * garment coordinate pins for instant size selection and add-to-bag.
 */
export function StickyEditorialLooks() {
  const { addToCart } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [pinOpen, setPinOpen] = useState(true);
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

  const currentLook = EDITORIAL_LOOKS[activeIdx] ?? EDITORIAL_LOOKS[0];
  const matchedProduct =
    demoProducts.find((p) => p.slug === currentLook.productSlug) ??
    demoProducts[0];

  const handleQuickBag = (size: string) => {
    const primaryColor = matchedProduct.colors[0];
    addToCart({
      productId: matchedProduct.id,
      slug: matchedProduct.slug,
      name: matchedProduct.name,
      fitLabel: matchedProduct.fitLabel,
      colorName: primaryColor.name,
      colorHex: primaryColor.hex,
      size,
      priceEgp: matchedProduct.priceEgp,
      image: primaryColor.image,
    });
  };

  return (
    <section
      id="editorial-looks"
      dir="ltr"
      aria-labelledby="editorial-looks-heading"
      className="border-t border-[#F0ECE5]/10 bg-[#0C0C0C] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="mb-10 flex flex-col gap-4 border-b border-[#F0ECE5]/10 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="editorial-looks-heading"
              className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl"
            >
              SHOP THE LOOK.
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#A5A19C]">
              Scroll through each look or tap the garment pin on the frame to
              add the silhouette directly to your bag.
            </p>
          </div>

          <Link
            href="/lookbook"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:text-[#A82C36]"
          >
            <span>Full Lookbook</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Pinned Sticky Frame with Interactive Garment Hotspot Pin */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/4.4] overflow-hidden border border-[#F0ECE5]/12 bg-[#171717]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentLook.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.03 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.15 }}
                  transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentLook.image}
                    alt={currentLook.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/25"
              />

              {/* Top-left Editorial Frame Index */}
              <div className="absolute left-4 top-4 border border-[#F0ECE5]/20 bg-[#090909]/85 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
                LOOK {currentLook.number} / 03
              </div>

              {/* Interactive Shop-the-Look Coordinate Pin */}
              <button
                type="button"
                onClick={() => setPinOpen((prev) => !prev)}
                aria-label={pinOpen ? "Hide garment tag" : "Inspect tagged garment"}
                aria-expanded={pinOpen}
                style={{
                  top: currentLook.pinPosition.top,
                  left: currentLook.pinPosition.left,
                }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border border-[#F0ECE5]/80 bg-[#090909]/85 text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
              >
                {pinOpen ? (
                  <X className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </button>

              {/* Floating Garment Callout Card */}
              <AnimatePresence>
                {pinOpen && (
                  <motion.div
                    key={matchedProduct.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-x-4 bottom-4 z-20 border border-[#F0ECE5]/16 bg-[#0B0B0B]/95 p-4 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                          {matchedProduct.fitLabel}
                        </p>
                        <Link
                          href={`/product/${matchedProduct.slug}`}
                          className="mt-0.5 block truncate text-sm font-bold text-[#F0ECE5] hover:underline"
                        >
                          {matchedProduct.name}
                        </Link>
                      </div>
                      <span className="shrink-0 text-sm font-bold tabular-nums text-[#F0ECE5]">
                        {formatEgp(matchedProduct.priceEgp)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0ECE5]/10 pt-3">
                      <div className="flex items-center gap-1.5">
                        <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                          Quick Add:
                        </span>
                        {matchedProduct.sizes.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => handleQuickBag(sz)}
                            className="inline-flex h-8 w-9 items-center justify-center border border-[#F0ECE5]/20 bg-[#171717] text-[11px] font-bold text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25] active:scale-[0.96]"
                          >
                            {sz}
                          </button>
                        ))}
                      </div>

                      <Link
                        href={`/product/${matchedProduct.slug}`}
                        className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5A19C] hover:text-[#F0ECE5]"
                      >
                        <ShoppingBag className="h-3 w-3 text-[#741E25]" />
                        <span>Details</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Scrollable Editorial Chapters */}
          <div className="space-y-6 lg:col-span-6 lg:space-y-8">
            {EDITORIAL_LOOKS.map((look, idx) => {
              const isActive = idx === activeIdx;
              const prod =
                demoProducts.find((p) => p.slug === look.productSlug) ??
                demoProducts[0];
              return (
                <div
                  key={look.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPinOpen(true);
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "cursor-pointer border p-6 transition-all duration-300 sm:p-8 lg:min-h-[250px]",
                    isActive
                      ? "border-[#741E25] bg-[#141011]"
                      : "border-[#F0ECE5]/10 bg-[#101010] opacity-65 hover:opacity-100"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#A82C36]">
                      LOOK {look.number} — {look.location}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[#F0ECE5]">
                      {formatEgp(prod.priceEgp)}
                    </span>
                  </div>

                  <h3 className="display-slant mt-3 text-3xl text-[#F0ECE5] sm:text-4xl">
                    {look.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A5A19C]">
                    {look.note}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#F0ECE5]/10 pt-5">
                    <Link
                      href={`/product/${prod.slug}`}
                      className="group inline-flex items-center gap-2 bg-[#741E25] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D] active:scale-[0.98]"
                    >
                      <span>Shop Piece</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/style-guide"
                      className="border-b border-[#F0ECE5]/25 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5A19C] transition-colors hover:border-[#F0ECE5] hover:text-[#F0ECE5]"
                    >
                      Compare Silhouette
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
