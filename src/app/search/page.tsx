import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SearchPageClient } from "@/components/catalog/SearchPageClient";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search LUXIANO silhouettes, washes, and collections across the demo storefront catalog.",
};

export default function SearchPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="SMART DISCOVERY"
        title="SEARCH."
        description="Search across fits, washes, and colors with instant suggestions and recent search history."
        breadcrumbs={[{ label: "Search" }]}
      />
      <SearchPageClient />
    </StoreShell>
  );
}
