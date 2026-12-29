"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  Info,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  ZoomIn,
  X,
} from "lucide-react";
import type { Product } from "@/types/store";
import { demoProducts } from "@/data/products";
import { getRelatedProducts } from "@/services/api/client";
import { formatEgp } from "@/lib/format";
import { useStore } from "@/components/layout/StoreProvider";
import { Breadcrumbs } from "@/components/ui/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordProductView,
    recentlyViewedIds,
  } = useStore();

  const [colorIdx, setColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [lensActive, setLensActive] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 });
  const [openAccordion, setOpenAccordion] = useState<string>("fit");

  const activeColor = product.colors[colorIdx] ?? product.colors[0];
  const galleryImages = useMemo(() => {
    if (activeColor.gallery && activeColor.gallery.length > 0) {
      return activeColor.gallery;
    }
    return [activeColor.image, activeColor.hoverImage].filter(Boolean);
  }, [activeColor]);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [colorIdx]);

  useEffect(() => {
    recordProductView(product.id);
  }, [product.id, recordProductView]);

  const saved = isWishlisted(product.id);
  const related = useMemo(() => getRelatedProducts(product, 4), [product]);
  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .filter((id) => id !== product.id)
        .map((id) => demoProducts.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, 4),
    [recentlyViewedIds, product.id]
  );

  const handleAdd = () => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        fitLabel: product.fitLabel,
        colorName: activeColor.name,
        colorHex: activeColor.hex,
        size: selectedSize,
        priceEgp: product.priceEgp,
        image: activeColor.image,
      },
      true,
      quantity
    );
  };

  return (
    <div className="bg-[#090909] pb-24 lg:pb-16">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: product.fitLabel, href: `/categories/${product.fit}` },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              {/* Thumbnails */}
              <div className="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:col-span-2 sm:flex-col">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={cn(
                      "aspect-[4/5] w-20 shrink-0 overflow-hidden border bg-[#171717] sm:w-full",
                      idx === activeImageIdx
                        ? "border-[#741E25]"
                        : "border-[#F0ECE5]/10 opacity-65 hover:opacity-100"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`${product.name} angle ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Stage with Precision Optical Fabric Loupe on Hover */}
              <div
                onMouseEnter={() => setLensActive(true)}
                onMouseLeave={() => setLensActive(false)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setLensPos({ x, y });
                }}
                className="relative order-1 aspect-[4/5] cursor-crosshair overflow-hidden border border-[#F0ECE5]/10 bg-[#171717] sm:order-2 sm:col-span-10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={galleryImages[activeImageIdx] ?? activeColor.image}
                  alt={`${product.name} — ${activeColor.name}`}
                  style={
                    lensActive
                      ? {
                          transformOrigin: `${lensPos.x}% ${lensPos.y}%`,
                          transform: "scale(1.85)",
                        }
                      : undefined
                  }
                  className="h-full w-full object-cover transition-transform duration-150 ease-out"
                />
                {product.isNew && (
                  <span className="pointer-events-none absolute left-4 top-4 bg-[#741E25] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
                    NEW
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Open full-screen zoom"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#F0ECE5]/20 bg-[#090909]/80 text-[#F0ECE5] transition-colors hover:bg-[#741E25]"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <span className="pointer-events-none absolute bottom-4 left-4 hidden border border-[#F0ECE5]/15 bg-[#090909]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A5A19C] lg:inline-block">
                  Hover to inspect texture
                </span>
              </div>
            </div>
          </div>

          {/* Right: Sticky Purchase Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/categories/${product.fit}`}
                  className="text-xs font-bold uppercase tracking-[0.2em] text-[#A82C36] hover:underline"
                >
                  {product.fitLabel}
                </Link>
              </div>

              <h1 className="display-slant mt-2 text-4xl text-[#F0ECE5] sm:text-5xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold tabular-nums text-[#F0ECE5]">
                  {formatEgp(product.priceEgp)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#A5A19C]">
                {product.description}
              </p>

              {/* Color Swatches */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Color / Wash
                  </span>
                  <span className="font-semibold text-[#F0ECE5]">
                    {activeColor.name}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={color.name}
                      className={cn(
                        "h-8 w-8 rounded-full border transition-transform",
                        idx === colorIdx
                          ? "border-[#F0ECE5] ring-2 ring-[#741E25] ring-offset-2 ring-offset-[#090909]"
                          : "border-[#F0ECE5]/25 hover:scale-105"
                      )}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Size (Sample Range)
                  </span>
                  <Link
                    href="/size-guide"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F0ECE5] underline decoration-[#741E25] underline-offset-4 hover:text-[#A82C36]"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>Size Guide</span>
                  </Link>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-h-[46px] border text-xs font-bold transition-colors",
                        selectedSize === size
                          ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                          : "border-[#F0ECE5]/15 bg-[#121212] text-[#F0ECE5] hover:border-[#F0ECE5]/50"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Primary Actions */}
              <div className="mt-7 flex gap-2.5">
                <div className="inline-flex items-center border border-[#F0ECE5]/15 bg-[#121212]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-[52px] w-11 items-center justify-center text-[#F0ECE5] hover:bg-[#1E1E1E]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="inline-flex h-[52px] w-11 items-center justify-center text-[#F0ECE5] hover:bg-[#1E1E1E]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex flex-1 min-h-[52px] items-center justify-center gap-2.5 bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={cn(
                    "inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center border transition-colors",
                    saved
                      ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                      : "border-[#F0ECE5]/20 bg-[#121212] text-[#F0ECE5] hover:border-[#F0ECE5]"
                  )}
                >
                  <Heart className={cn("h-4 w-4", saved && "fill-current")} />
                </button>
              </div>

              {/* Discreet Release Preview Note */}
              <div className="mt-5 flex items-start gap-2.5 border border-[#F0ECE5]/10 bg-[#121212] p-3.5 text-xs text-[#A5A19C]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#741E25]" />
                <span>
                  Lookbook preview edition. Final measurements and live stock
                  update automatically upon collection release.
                </span>
              </div>

              {/* Accordions */}
              <div className="mt-7 divide-y divide-[#F0ECE5]/10 border-y border-[#F0ECE5]/10">
                {[
                  {
                    id: "fit",
                    title: "Fit & Silhouette",
                    body: product.fitNotes,
                  },
                  {
                    id: "details",
                    title: "Fabric & Care (Preview)",
                    body: `${product.fabricNote}. ${product.careNote}`,
                  },
                  {
                    id: "delivery",
                    title: "Delivery & Returns",
                    body: "Nationwide Egypt delivery rules, governorate shipping rates, and return/exchange policies are configured per store launch settings. Visit Shipping & Returns for current guidance.",
                  },
                ].map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? "" : acc.id)
                        }
                        className="flex w-full items-center justify-between py-4 text-left text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]"
                      >
                        <span>{acc.title}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-[#A5A19C] transition-transform",
                            isOpen && "rotate-180 text-[#741E25]"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-xs leading-relaxed text-[#A5A19C]">
                          {acc.body}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quick Trust Notes */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-[11px] text-[#A5A19C]">
                <Link
                  href="/shipping"
                  className="flex items-center gap-2 border border-[#F0ECE5]/8 bg-[#121212] p-3 hover:border-[#F0ECE5]/25"
                >
                  <Truck className="h-4 w-4 shrink-0 text-[#741E25]" />
                  <span>Egypt Shipping Info</span>
                </Link>
                <Link
                  href="/returns"
                  className="flex items-center gap-2 border border-[#F0ECE5]/8 bg-[#121212] p-3 hover:border-[#F0ECE5]/25"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#741E25]" />
                  <span>Returns &amp; Exchanges</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[#F0ECE5]/10 pt-14">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <div className="mb-2 h-[2px] w-10 bg-[#741E25]" />
              <h2 className="display-slant text-3xl text-[#F0ECE5] sm:text-4xl">
                RELATED SILHOUETTES
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#A5A19C] hover:text-[#F0ECE5]"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-16 border-t border-[#F0ECE5]/10 pt-14">
            <h2 className="display-slant mb-8 text-3xl text-[#F0ECE5]">
              RECENTLY VIEWED
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
              {recentlyViewed.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#F0ECE5]/15 bg-[#090909]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-[#F0ECE5]">
            {product.name}
          </p>
          <p className="text-xs font-bold tabular-nums text-[#A5A19C]">
            {formatEgp(product.priceEgp)} · Size {selectedSize}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#741E25] px-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5]"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Add to Bag</span>
        </button>
      </div>

      {/* Image Zoom Lightbox */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center border border-[#F0ECE5]/25 bg-[#121212] text-[#F0ECE5]"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={galleryImages[activeImageIdx] ?? activeColor.image}
            alt={product.name}
            className="max-h-[90vh] max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
