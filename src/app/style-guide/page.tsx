import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { StyleGuideClient } from "@/components/editorial/StyleGuideClient";

export const metadata: Metadata = {
  title: "Style Guide & Find Your Fit",
  description:
    "Compare LUXIANO Baggy, Straight, and Wide Leg silhouettes and discover the right fit for your style.",
};

export default function StyleGuidePage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="FIT ARCHITECTURE"
        title="STYLE GUIDE."
        description="Compare silhouettes side-by-side and use our transparent fit selector to navigate LUXIANO's cuts."
        breadcrumbs={[{ label: "Style Guide" }]}
      />
      <StyleGuideClient />
    </StoreShell>
  );
}
