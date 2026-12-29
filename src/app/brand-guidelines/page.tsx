import type { Metadata } from "next";
import { BrandGuidelinesClient } from "@/components/brand/BrandGuidelinesClient";

export const metadata: Metadata = {
  title: "Brand Guidelines & Design System",
  description:
    "Official LUXIANO interactive brand manual covering logo architecture, color tokens, typography scale, UI components, photography direction, and platform readiness.",
  robots: { index: false, follow: false },
};

export default function BrandGuidelinesPage() {
  return <BrandGuidelinesClient />;
}
