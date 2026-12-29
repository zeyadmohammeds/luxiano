"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Info, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";
import { cn } from "@/lib/utils";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setActivePolicy,
  } = useStore();

  const [colorIdx, setColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("32");

  useEffect(() => {
    if (!quickViewProduct) return;
    setColorIdx(0);
    setSelectedSize(quickViewProduct.sizes[1] ?? quickViewProduct.sizes[0]);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quickViewProduct, setQuickViewProduct]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[#F0ECE5]/14 bg-[#121212] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-[#F0ECE5]/15 bg-[#090909]/85 text-[#F0ECE5] transition-colors hover:bg-[#741E25]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual */}
            <div className="relative aspect-[4/5] bg-[#171717] md:aspect-auto md:min-h-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  (
                    quickViewProduct.colors[colorIdx] ??
                    quickViewProduct.colors[0]
                  ).image
                }
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-[#090909]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A5A19C]">
                Temporary Visual Placeholder
              </span>
            </div>

            {/* Right Info */}
            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                    {quickViewProduct.fitLabel}
                  </span>
                  <span className="border border-[#F0ECE5]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                    Demo Item
                  </span>
                </div>

                <h3
                  id="quick-view-title"
                  className="mt-2 font-display text-3xl uppercase tracking-wide text-[#F0ECE5]"
                >
                  {quickViewProduct.name}
                </h3>

                <p className="mt-2 text-lg font-bold text-[#F0ECE5]">
                  {formatEgp(quickViewProduct.priceEgp)}
                </p>

                <p className="mt-4 text-xs leading-relaxed text-[#A5A19C]">
                  {quickViewProduct.description}
                </p>

                {/* Color Picker */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-[#A5A19C]">
                      Wash / Color
                    </span>
                    <span className="font-medium text-[#F0ECE5]">
                      {
                        (
                          quickViewProduct.colors[colorIdx] ??
                          quickViewProduct.colors[0]
                        ).name
                      }
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    {quickViewProduct.colors.map((color, idx) => (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setColorIdx(idx)}
                        aria-label={color.name}
                        className={cn(
                          "h-7 w-7 rounded-full border transition-transform",
                          idx === colorIdx
                            ? "border-[#F0ECE5] ring-2 ring-[#741E25] ring-offset-2 ring-offset-[#121212]"
                            : "border-[#F0ECE5]/25 hover:scale-105"
                        )}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Picker */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-[#A5A19C]">
                      Sample Size (EU/Waist)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(null);
                        setActivePolicy("size-guide");
                      }}
                      className="underline decoration-[#741E25] underline-offset-4 text-[#F0ECE5] hover:text-[#A82C36]"
                    >
                      Size Guide
                    </button>
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "min-h-[42px] border text-xs font-bold transition-colors",
                          selectedSize === size
                            ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                            : "border-[#F0ECE5]/15 bg-[#171717] text-[#F0ECE5] hover:border-[#F0ECE5]/40"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const activeColor =
                        quickViewProduct.colors[colorIdx] ??
                        quickViewProduct.colors[0];
                      addToCart({
                        productId: quickViewProduct.id,
                        slug: quickViewProduct.slug,
                        name: quickViewProduct.name,
                        fitLabel: quickViewProduct.fitLabel,
                        colorName: activeColor.name,
                        colorHex: activeColor.hex,
                        size: selectedSize,
                        priceEgp: quickViewProduct.priceEgp,
                        image: activeColor.image,
                      });
                      setQuickViewProduct(null);
                    }}
                    className="flex flex-1 min-h-[48px] items-center justify-center gap-2.5 bg-[#741E25] px-5 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    aria-label="Toggle wishlist"
                    className={cn(
                      "inline-flex min-h-[48px] w-12 items-center justify-center border transition-colors",
                      isWishlisted(quickViewProduct.id)
                        ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                        : "border-[#F0ECE5]/20 bg-[#171717] text-[#F0ECE5] hover:border-[#F0ECE5]/50"
                    )}
                  >
                    <Heart
                      className={cn(
                        "h-4 w-4",
                        isWishlisted(quickViewProduct.id) && "fill-current"
                      )}
                    />
                  </button>
                </div>

                <Link
                  href={`/product/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#F0ECE5]/15 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5] transition-colors hover:border-[#F0ECE5]/50 hover:bg-[#171717]"
                >
                  <span>View Full Product Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <p className="flex items-start gap-2 text-[11px] text-[#A5A19C]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
                  <span>{quickViewProduct.fabricNote}. Preview item only — not live stock.</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
