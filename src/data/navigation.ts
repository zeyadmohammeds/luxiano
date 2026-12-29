import type { FitSlug } from "@/types/store";

export interface NavItem {
  label: string;
  labelAr: string;
  href: string;
  hasDropdown?: boolean;
}

export const primaryNavItems: NavItem[] = [
  { label: "Shop", labelAr: "المتجر", href: "/shop", hasDropdown: true },
  { label: "New Arrivals", labelAr: "وصل حديثاً", href: "/new-arrivals" },
  { label: "Collections", labelAr: "المجموعات", href: "/collections" },
  { label: "Lookbook", labelAr: "اللوك بوك", href: "/lookbook" },
  { label: "Brand Story", labelAr: "قصتنا", href: "/brand-story" },
];

export const shopDropdownLinks: Array<{
  label: string;
  subtitle: string;
  href: string;
  fit?: FitSlug | "all";
}> = [
  {
    label: "Shop All",
    subtitle: "Full catalog with multi-facet filters",
    href: "/shop",
    fit: "all",
  },
  {
    label: "Baggy Pants",
    subtitle: "Oversized volume & stacked hem",
    href: "/categories/baggy",
    fit: "baggy",
  },
  {
    label: "Straight Pants",
    subtitle: "Clean vertical street drop",
    href: "/categories/straight",
    fit: "straight",
  },
  {
    label: "Wide Leg Pants",
    subtitle: "Bold architectural drape",
    href: "/categories/wide-leg",
    fit: "wide-leg",
  },
  {
    label: "Find Your Fit",
    subtitle: "Interactive silhouette guide",
    href: "/style-guide",
  },
];

export const footerShopLinks: Array<{ label: string; href: string }> = [
  { label: "Shop All", href: "/shop" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Collections", href: "/collections" },
  { label: "Baggy Pants", href: "/categories/baggy" },
  { label: "Straight Pants", href: "/categories/straight" },
  { label: "Wide Leg Pants", href: "/categories/wide-leg" },
];

export const footerDiscoverLinks: Array<{ label: string; href: string }> = [
  { label: "Lookbook", href: "/lookbook" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Journal", href: "/journal" },
  { label: "Style Guide", href: "/style-guide" },
  { label: "Brand Story", href: "/brand-story" },
  { label: "About", href: "/about" },
];

export const footerSupportLinks: Array<{ label: string; href: string }> = [
  { label: "Size Guide", href: "/size-guide" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Order Tracking", href: "/order-tracking" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerLegalLinks: Array<{ label: string; href: string }> = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
