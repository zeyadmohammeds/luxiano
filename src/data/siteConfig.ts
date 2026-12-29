import type { PolicyContent, PolicyKey, SiteConfig } from "@/types/store";

function parseShippingThreshold(): number | null {
  const raw = process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_EGP;
  if (!raw) return 1500;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export const siteConfig: SiteConfig = {
  brandName: "LUXIANO",
  positioning: "PREMIUM STYLE. UNFILTERED ATTITUDE.",
  campaignStatement: "OWN THE FIT.",
  secondaryStatement: "NOT JUST WHAT YOU WEAR. WHO YOU ARE.",
  currency: "EGP",
  locale: "en-EG",
  isDemoStorefront: true,
  shipping: {
    freeShippingThresholdEgp: parseShippingThreshold(),
    announcementFallback: "FREE SHIPPING THRESHOLD CONFIGURABLE AT LAUNCH",
  },
  social: {
    instagramHandle: "@luxiano.1",
    instagramUrl: "https://www.instagram.com/luxiano.1/",
  },
};

export function getAnnouncementText(locale: "en" | "ar" = "en"): string {
  const threshold = siteConfig.shipping.freeShippingThresholdEgp;
  if (threshold !== null) {
    const formatted = new Intl.NumberFormat("en-EG").format(threshold);
    return locale === "ar"
      ? `شحن مجاني للطلبات التي تتجاوز ${formatted} ج.م (إعداد تجريبي)`
      : `FREE SHIPPING ON ORDERS OVER ${formatted} EGP`;
  }
  return siteConfig.shipping.announcementFallback;
}

export const policyDocuments: Record<PolicyKey, PolicyContent> = {
  "size-guide": {
    key: "size-guide",
    title: "Size Guide",
    subtitle: "Denim fit architecture & reference guide",
    note: "Exact garment measurements in centimeters will sync directly from the LUXIANO product catalog API upon launch.",
    items: [
      {
        heading: "Baggy Fit",
        body: "Generous room through the hip, thigh, and knee with a relaxed stack over sneakers. Take your regular waist size for the intended drape.",
      },
      {
        heading: "Straight Fit",
        body: "Structured through the thigh with a clean, straight drop from knee to hem. Built for everyday wear with balanced volume.",
      },
      {
        heading: "Wide Leg Fit",
        body: "Full architectural silhouette from hip to hem with an uninterrupted wide leg opening designed for bold proportions.",
      },
    ],
  },
  shipping: {
    key: "shipping",
    title: "Shipping Policy",
    subtitle: "Egypt nationwide delivery configuration",
    note: "Delivery timelines, governorate rates, and free-shipping thresholds are managed via store configuration and will be finalized at launch.",
    items: [
      {
        heading: "Configurable Free Shipping",
        body: "The announcement bar threshold is environment-configurable so LUXIANO can update promotional shipping rules without redeploying the storefront.",
      },
      {
        heading: "Order Dispatch & Tracking",
        body: "Live order dispatch notifications and courier tracking will connect through the upcoming NestJS order service.",
      },
    ],
  },
  returns: {
    key: "returns",
    title: "Returns & Exchanges",
    subtitle: "Size exchange & return guidance",
    note: "Official return windows, exchange terms, and condition guidelines will be published here once LUXIANO operations go live.",
    items: [
      {
        heading: "Need Assistance Right Now?",
        body: "For current orders, sizing questions, or direct inquiries, reach out to the team through the official LUXIANO Instagram account (@luxiano.1).",
      },
    ],
  },
  faqs: {
    key: "faqs",
    title: "Frequently Asked Questions",
    subtitle: "Storefront preview & ordering info",
    note: "This storefront preview demonstrates the LUXIANO digital flagship experience using temporary editorial imagery and sample catalog items.",
    items: [
      {
        heading: "Are the items shown here live inventory?",
        body: "No. Product titles, sample EGP prices, sizes, and visuals are temporary demo placeholders prepared ahead of backend catalog integration.",
      },
      {
        heading: "Where can I see official LUXIANO drops?",
        body: "Follow @luxiano.1 on Instagram for real drops, styling lookbooks, and official launch announcements.",
      },
    ],
  },
  contact: {
    key: "contact",
    title: "Contact LUXIANO",
    subtitle: "Connect with the brand",
    note: "Official support email and WhatsApp channels can be configured in site settings before launch.",
    items: [
      {
        heading: "Instagram Direct",
        body: "Message @luxiano.1 on Instagram for drop alerts, fit inquiries, and direct brand contact.",
      },
    ],
  },
};
