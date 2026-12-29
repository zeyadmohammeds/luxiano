import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { WishlistClient } from "@/components/catalog/WishlistClient";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved LUXIANO streetwear pieces.",
};

export default function WishlistPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="SAVED ROTATION"
        title="WISHLIST."
        badge="Stored Locally"
        breadcrumbs={[{ label: "Wishlist" }]}
      />
      <WishlistClient />
    </StoreShell>
  );
}
