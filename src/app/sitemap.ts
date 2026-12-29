import type { MetadataRoute } from "next";
import { demoProducts } from "@/data/products";
import { collections } from "@/data/collections";
import { campaigns, journalArticles } from "@/data/editorial";
import { fitCategories } from "@/data/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://luxiano.store";
  const staticRoutes = [
    "",
    "/shop",
    "/new-arrivals",
    "/collections",
    "/search",
    "/lookbook",
    "/campaigns",
    "/journal",
    "/style-guide",
    "/brand-story",
    "/about",
    "/cart",
    "/wishlist",
    "/contact",
    "/faq",
    "/size-guide",
    "/shipping",
    "/returns",
    "/privacy",
    "/terms",
    "/order-tracking",
  ];

  const dynamicRoutes = [
    ...demoProducts.map((p) => `/product/${p.slug}`),
    ...collections.map((c) => `/collections/${c.slug}`),
    ...fitCategories.map((c) => `/categories/${c.slug}`),
    ...campaigns.map((c) => `/campaigns/${c.slug}`),
    ...journalArticles.map((j) => `/journal/${j.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/product") ? 0.8 : 0.6,
  }));
}
