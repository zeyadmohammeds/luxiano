import type { Collection } from "@/types/store";

export const collections: Collection[] = [
  {
    id: "col-own-the-fit",
    slug: "own-the-fit",
    title: "OWN THE FIT",
    seasonTag: "FLAGSHIP CAMPAIGN · PREVIEW",
    tagline: "Signature silhouettes built around confidence and movement.",
    description:
      "The core LUXIANO lineup bringing together our relaxed Baggy, architectural Wide Leg, and structured Straight silhouettes in dark urban washes.",
    coverImage: "/images/hero-1.jpg",
    coverAlt: "OWN THE FIT campaign preview — brutalist concrete streetwear styling",
    isDemoCollection: true,
  },
  {
    id: "col-concrete-rotation",
    slug: "concrete-rotation",
    title: "CONCRETE ROTATION",
    seasonTag: "URBAN ARCHIVE · PREVIEW",
    tagline: "Muted concrete tones, washed blacks, and warm ecru contrasts.",
    description:
      "Inspired by raw architectural textures and street-level utility. Everyday statement pants designed to anchor minimalist and bold looks alike.",
    coverImage: "/images/hero-2.jpg",
    coverAlt: "CONCRETE ROTATION collection preview — relaxed denim against concrete",
    isDemoCollection: true,
  },
  {
    id: "col-raw-texture",
    slug: "raw-texture",
    title: "RAW TEXTURE",
    seasonTag: "DENIM STUDY · PREVIEW",
    tagline: "Heavyweight drape, deep washes, and unapologetic volume.",
    description:
      "A focused study on dark indigo, espresso, and raw charcoal washes celebrating bold proportions and distinct leg openings.",
    coverImage: "/images/banner-denim-macro.jpg",
    coverAlt: "RAW TEXTURE collection preview — macro dark denim texture",
    isDemoCollection: true,
  },
];
