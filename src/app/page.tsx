import { StoreShell } from "@/components/layout/StoreShell";
import { HeroCampaign } from "@/components/hero/HeroCampaign";
import { KineticMarquee } from "@/components/ui/KineticMarquee";
import { ShopByFit } from "@/components/categories/ShopByFit";
import { NewArrivals } from "@/components/products/NewArrivals";
import { StickyEditorialLooks } from "@/components/campaigns/StickyEditorialLooks";
import { BrandBanner } from "@/components/campaigns/BrandBanner";
import { OurStory } from "@/components/campaigns/OurStory";
import { InstagramGallery } from "@/components/social/InstagramGallery";

/**
 * Distilled, art-directed 7-beat flagship homepage:
 * zero duplicate sections, zero AI-template chrome, grounded editorial pacing.
 */
export default function HomePage() {
  return (
    <StoreShell>
      <HeroCampaign />
      <KineticMarquee />
      <ShopByFit />
      <NewArrivals />
      <StickyEditorialLooks />
      <BrandBanner />
      <OurStory />
      <InstagramGallery />
    </StoreShell>
  );
}
