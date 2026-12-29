import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout Preview",
  description:
    "Egypt-ready multi-step checkout preview with EGP currency and governorate selection.",
};

export default function CheckoutPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="EGYPT CHECKOUT FLOW"
        title="CHECKOUT."
        badge="Frontend Simulation Preview"
        breadcrumbs={[
          { label: "Bag", href: "/cart" },
          { label: "Checkout" },
        ]}
      />
      <CheckoutClient />
    </StoreShell>
  );
}
