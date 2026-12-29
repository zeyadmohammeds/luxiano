import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your LUXIANO shopping bag, quantities, and promo codes.",
};

export default function CartPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="YOUR SELECTION"
        title="SHOPPING BAG."
        badge="Persistent Local Preview"
        breadcrumbs={[{ label: "Bag" }]}
      />
      <CartPageClient />
    </StoreShell>
  );
}
