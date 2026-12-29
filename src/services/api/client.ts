import { demoProducts } from "@/data/products";
import { collections } from "@/data/collections";
import type { ApiEnvelope, ProductFilterQuery } from "@/services/api/contracts";
import type { Collection, Product } from "@/types/store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export function isBackendConnected(): boolean {
  return Boolean(API_BASE_URL && API_BASE_URL.trim().length > 0);
}

/**
 * Products service adapter.
 * Uses local demo catalog while `NEXT_PUBLIC_API_BASE_URL` is unset.
 */
export function queryCatalogProducts(
  query: ProductFilterQuery = {}
): ApiEnvelope<Product[]> {
  let items = [...demoProducts];

  if (query.search?.trim()) {
    const q = query.search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fitLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }

  if (query.category && query.category !== "all") {
    items = items.filter((p) => p.fit === query.category);
  }

  if (query.collection && query.collection !== "all") {
    items = items.filter((p) => p.collectionSlugs.includes(query.collection!));
  }

  if (query.sizes && query.sizes.length > 0) {
    items = items.filter((p) =>
      query.sizes!.some((size) => p.sizes.includes(size))
    );
  }

  if (query.colors && query.colors.length > 0) {
    items = items.filter((p) =>
      p.colors.some((c) => query.colors!.includes(c.name))
    );
  }

  if (typeof query.minPriceEgp === "number") {
    items = items.filter((p) => p.priceEgp >= query.minPriceEgp!);
  }

  if (typeof query.maxPriceEgp === "number") {
    items = items.filter((p) => p.priceEgp <= query.maxPriceEgp!);
  }

  if (query.inStockOnly) {
    items = items.filter((p) => p.availabilityStatus === "demo_available");
  }

  switch (query.sort) {
    case "price-asc":
      items.sort((a, b) => a.priceEgp - b.priceEgp);
      break;
    case "price-desc":
      items.sort((a, b) => b.priceEgp - a.priceEgp);
      break;
    case "newest":
      items.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      break;
    default:
      break;
  }

  return {
    data: items,
    meta: {
      total: items.length,
      source: isBackendConnected() ? "nestjs-api" : "demo",
    },
  };
}

export function getProductBySlug(slug: string): Product | undefined {
  return demoProducts.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return demoProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.fit === product.fit ? 1 : 0;
      const bMatch = b.fit === product.fit ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
