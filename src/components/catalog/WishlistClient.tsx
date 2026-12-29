"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { demoProducts } from "@/data/products";
import { useStore } from "@/components/layout/StoreProvider";
import { ProductCard } from "@/components/products/ProductCard";

export function WishlistClient() {
  const { wishlistIds } = useStore();
  const savedProducts = demoProducts.filter((p) => wishlistIds.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:px-10">
        <Heart className="mx-auto h-11 w-11 text-[#A5A19C]/40" />
        <h2 className="display-slant mt-5 text-4xl text-[#F0ECE5]">
          NO SAVED PIECES YET
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#A5A19C]">
          Tap the heart button on any product card to curate your personal
          LUXIANO rotation.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {savedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
