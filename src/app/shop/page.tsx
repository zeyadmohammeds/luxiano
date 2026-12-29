import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopCatalogClient } from "@/components/catalog/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Explore the LUXIANO streetwear pants & denim catalog — filter by silhouette, wash, size, collection, and sample price.",
};

export default function ShopPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="LUXIANO CATALOG"
        title="SHOP THE LINEUP."
        description="Filter across Baggy, Straight, and Wide Leg silhouettes, collections, sizes, and washes."
        breadcrumbs={[{ label: "Shop" }]}
      />
      <ShopCatalogClient />
    </StoreShell>
  );
}
