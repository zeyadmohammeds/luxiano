import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopCatalogClient } from "@/components/catalog/ShopCatalogClient";

export const metadata: Metadata = {
  title: "New Arrivals",
  description:
    "Latest LUXIANO silhouettes — newly previewed baggy, wide-leg, and straight pants.",
};

export default function NewArrivalsPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="LATEST DROP"
        title="NEW ARRIVALS."
        description="Fresh silhouettes engineered with heavyweight drape and high-contrast street attitude. Preview catalog only — live drops sync via API."
        badge="Demo Drop Preview"
        breadcrumbs={[{ label: "New Arrivals" }]}
      />
      <ShopCatalogClient onlyNew />
    </StoreShell>
  );
}
