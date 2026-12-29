export type FitSlug = "baggy" | "straight" | "wide-leg";
export type LocaleCode = "en" | "ar";

export interface ProductColorOption {
  id: string;
  name: string;
  hex: string;
  image: string;
  hoverImage: string;
  gallery?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  fit: FitSlug;
  fitLabel: string;
  collectionSlugs: string[];
  priceEgp: number;
  isNew?: boolean;
  isDemoItem: true;
  availabilityStatus: "demo_available" | "demo_low_stock";
  availabilityLabel: string;
  description: string;
  fitNotes: string;
  fabricNote: string;
  careNote: string;
  sizes: string[];
  colors: ProductColorOption[];
}

export interface FitCategory {
  id: string;
  slug: FitSlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  editorialIntro: string;
  silhouettePoints: string[];
  image: string;
  alt: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  seasonTag: string;
  tagline: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  isDemoCollection: true;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  statement: string;
  summary: string;
  editorialBody: string[];
  heroImage: string;
  heroAlt: string;
  gallery: Array<{ image: string; caption: string }>;
  featuredProductSlugs: string[];
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  title: string;
  fitTag: FitSlug;
  stylingNote: string;
  image: string;
  alt: string;
  productSlug: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  isEditorialPreview: true;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  headlineLines: string[];
  supportingText: string;
  primaryCta: {
    label: string;
    href: string;
  };
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface SocialPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  aspect?: "square" | "tall";
  isCrestTile?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  fitLabel: string;
  colorName: string;
  colorHex: string;
  size: string;
  priceEgp: number;
  quantity: number;
  image: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  governorate: string;
  city: string;
  street: string;
  isDefault?: boolean;
}

export interface DemoOrderRecord {
  id: string;
  dateLabel: string;
  status: "Preview Sample";
  totalEgp: number;
  shippingAddress: string;
  paymentLabel: string;
  items: Array<{
    name: string;
    variant: string;
    size: string;
    quantity: number;
    priceEgp: number;
    image: string;
  }>;
}

export type PolicyKey =
  | "size-guide"
  | "shipping"
  | "returns"
  | "faqs"
  | "contact";

export interface PolicyContent {
  key: PolicyKey;
  title: string;
  subtitle: string;
  note: string;
  items: Array<{
    heading: string;
    body: string;
  }>;
}

export interface SiteConfig {
  brandName: string;
  positioning: string;
  campaignStatement: string;
  secondaryStatement: string;
  currency: "EGP";
  locale: string;
  isDemoStorefront: boolean;
  shipping: {
    freeShippingThresholdEgp: number | null;
    announcementFallback: string;
  };
  social: {
    instagramHandle: string;
    instagramUrl: string;
  };
}
