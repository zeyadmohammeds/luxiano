"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/types/store";
import { formatEgp } from "@/lib/format";
import { useStore } from "@/components/layout/StoreProvider";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
}

export function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } =
    useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [showQuickSizes, setShowQuickSizes] = useState(false);

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const saved = isWishlisted(product.id);

  const handleQuickAddSize = (size: string) => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      fitLabel: product.fitLabel,
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      size,
      priceEgp: product.priceEgp,
      image: activeColor.image,
    });
    setShowQuickSizes(false);
  };

  if (layout === "list") {
    return (
      <article className="group grid grid-cols-1 gap-4 border border-[#F0ECE5]/10 bg-[#121212] p-4 sm:grid-cols-12 sm:items-center">
        <Link
          href={`/product/${product.slug}`}
          className="relative aspect-[4/5] overflow-hidden bg-[#171717] sm:col-span-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeColor.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.isNew && (
            <span className="absolute left-2.5 top-2.5 bg-[#741E25] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
              NEW
            </span>
          )}
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:col-span-9 sm:px-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A82C36]">
                {product.fitLabel}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                {product.availabilityLabel}
              </span>
            </div>
            <Link
              href={`/product/${product.slug}`}
              className="mt-1.5 block font-display text-2xl uppercase tracking-wide text-[#F0ECE5] hover:text-[#A5A19C]"
            >
              {product.name}
            </Link>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A5A19C]">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE5]/10 pt-4">
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold tabular-nums text-[#F0ECE5]">
                {formatEgp(product.priceEgp)}
              </span>
              <div className="flex items-center gap-1.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.id}
                    type="button"
                    aria-label={color.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={cn(
                      "h-4 w-4 rounded-full border",
                      idx === selectedColorIdx
                        ? "border-[#F0ECE5] ring-1 ring-[#F0ECE5] ring-offset-2 ring-offset-[#121212]"
                        : "border-[#F0ECE5]/30"
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/product/${product.slug}`}
                className="inline-flex min-h-[40px] items-center bg-[#741E25] px-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                View Product
              </Link>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                className="inline-flex min-h-[40px] items-center border border-[#F0ECE5]/20 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F0ECE5] hover:border-[#F0ECE5]"
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center border",
                  saved
                    ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                    : "border-[#F0ECE5]/20 text-[#F0ECE5] hover:border-[#F0ECE5]"
                )}
              >
                <Heart className={cn("h-4 w-4", saved && "fill-current")} />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group flex flex-col"
      onMouseLeave={() => setShowQuickSizes(false)}
    >
      {/* Portrait Editorial Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F0ECE5]/8 bg-[#171717]">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          {/* Primary Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeColor.image}
            alt={`${product.name} in ${activeColor.name} — temporary demo visual`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />

          {/* Secondary Hover Image Transition */}
          {activeColor.hoverImage && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={activeColor.hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Subtle Bottom Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090909]/80 via-[#090909]/20 to-transparent"
        />

        {/* Top Left: NEW Badge */}
        {product.isNew && (
          <span className="pointer-events-none absolute left-3 top-3 z-10 bg-[#741E25] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
            NEW
          </span>
        )}

        {/* Top Right: Wishlist Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleWishlist(product)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className={cn(
            "absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center border transition-colors",
            saved
              ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
              : "border-[#F0ECE5]/20 bg-[#090909]/65 text-[#F0ECE5] hover:border-[#F0ECE5]/60 hover:bg-[#090909]"
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </motion.button>

        {/* Bottom Overlay: Quick View & Quick Add */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex flex-col gap-1.5">
          {showQuickSizes ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="border border-[#F0ECE5]/15 bg-[#090909]/95 p-2.5 backdrop-blur-xs"
            >
              <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A5A19C]">
                Select Size
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleQuickAddSize(size)}
                    className="min-h-[34px] border border-[#F0ECE5]/20 bg-[#171717] text-xs font-semibold text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="flex gap-1 sm:translate-y-2 sm:gap-1.5 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
              <button
                type="button"
                onClick={() => setShowQuickSizes(true)}
                className="flex flex-1 min-h-[36px] items-center justify-center gap-1 whitespace-nowrap bg-[#090909]/92 px-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F0ECE5] transition-colors hover:bg-[#741E25] sm:min-h-[38px] sm:gap-1.5 sm:px-2.5 sm:text-[11px] sm:tracking-[0.14em]"
              >
                <Plus className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                <span>Quick Add</span>
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                aria-label={`Quick view ${product.name}`}
                className="inline-flex min-h-[36px] w-9 shrink-0 items-center justify-center border border-[#F0ECE5]/20 bg-[#090909]/92 text-[#F0ECE5] transition-colors hover:border-[#F0ECE5] hover:bg-[#171717] sm:min-h-[38px] sm:w-10"
              >
                <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Metadata Row */}
      <div className="mt-3 flex flex-col gap-2 sm:mt-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
        <div className="min-w-0 flex-1">
          <Link
            href={`/product/${product.slug}`}
            className="block w-full truncate text-left text-xs font-semibold tracking-wide text-[#F0ECE5] transition-colors hover:text-[#A5A19C] sm:text-sm"
          >
            {product.name}
          </Link>
          <div className="mt-1">
            <span className="text-xs font-bold tabular-nums tracking-wide text-[#F0ECE5] sm:text-sm">
              {formatEgp(product.priceEgp)}
            </span>
          </div>
        </div>

        {/* Color Swatches */}
        <div
          className="flex shrink-0 items-center gap-1.5 sm:pt-1"
          role="group"
          aria-label={`Available colors for ${product.name}`}
        >
          {product.colors.map((color, index) => {
            const isActive = index === selectedColorIdx;
            return (
              <button
                key={color.id}
                type="button"
                title={color.name}
                aria-label={`Preview ${color.name}`}
                aria-pressed={isActive}
                onClick={() => setSelectedColorIdx(index)}
                className={cn(
                  "h-3.5 w-3.5 rounded-full border transition-transform sm:h-4 sm:w-4",
                  isActive
                    ? "scale-110 border-[#F0ECE5] ring-1 ring-[#F0ECE5] ring-offset-2 ring-offset-[#090909]"
                    : "border-[#F0ECE5]/30 hover:scale-105"
                )}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}
