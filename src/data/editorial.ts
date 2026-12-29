import type { Campaign, JournalArticle, LookbookEntry } from "@/types/store";

export const campaigns: Campaign[] = [
  {
    id: "camp-own-the-fit",
    slug: "own-the-fit",
    title: "OWN THE FIT.",
    subtitle: "PRIMARY BRAND CAMPAIGN",
    statement: "PREMIUM STYLE. UNFILTERED ATTITUDE.",
    summary:
      "Shot against dark brutalist concrete architecture, OWN THE FIT defines the visual foundation of LUXIANO — bold proportion, effortless stance, and zero apology.",
    editorialBody: [
      "Streetwear starts from the ground up. The silhouette of what you wear sets your presence before you say a word.",
      "OWN THE FIT explores three distinct proportions — Baggy, Straight, and Wide Leg — photographed in raw concrete environments where structure, shadow, and stance carry the frame.",
      "Note: All imagery and sample catalog references in this campaign page are temporary frontend editorial placeholders prepared ahead of LUXIANO's official production shoot and API launch.",
    ],
    heroImage: "/images/hero-1.jpg",
    heroAlt: "OWN THE FIT campaign visual placeholder",
    gallery: [
      {
        image: "/images/hero-1.jpg",
        caption: "Frame 01 — Seated brutalist concrete stance · Baggy silhouette",
      },
      {
        image: "/images/fit-baggy.jpg",
        caption: "Frame 02 — Charcoal washed baggy drape in motion",
      },
      {
        image: "/images/story-portrait.jpg",
        caption: "Frame 03 — Dusk architectural portrait",
      },
    ],
    featuredProductSlugs: [
      "demo-baggy-denim-washed-indigo",
      "demo-wide-leg-washed-black",
      "demo-baggy-denim-charcoal",
    ],
  },
  {
    id: "camp-not-just-what-you-wear",
    slug: "not-just-what-you-wear",
    title: "NOT JUST WHAT YOU WEAR. WHO YOU ARE.",
    subtitle: "SECONDARY BRAND CAMPAIGN",
    statement: "NOT JUST DENIM. YOUR STATEMENT.",
    summary:
      "A closer study of material weight, deep burgundy accents, and everyday self-expression built for a generation that creates its own rules.",
    editorialBody: [
      "LUXIANO is built as a complete fashion identity — extending beyond a single garment into a disciplined visual language of deep black, raw concrete, off-white, and signature burgundy.",
      "Every detail, from pocket structure to silhouette fall over footwear, is treated with editorial intent.",
      "Note: This campaign feature demonstrates LUXIANO's digital storytelling architecture using clearly labeled temporary placeholder imagery.",
    ],
    heroImage: "/images/banner-denim-macro.jpg",
    heroAlt: "NOT JUST WHAT YOU WEAR campaign macro visual placeholder",
    gallery: [
      {
        image: "/images/banner-denim-macro.jpg",
        caption: "Frame 01 — Macro denim twill & signature burgundy accent",
      },
      {
        image: "/images/gallery-detail.jpg",
        caption: "Frame 02 — Back pocket construction detail",
      },
      {
        image: "/images/gallery-rack.jpg",
        caption: "Frame 03 — Backstage studio wash rotation",
      },
    ],
    featuredProductSlugs: [
      "demo-baggy-pants-espresso",
      "demo-straight-denim-ecru",
      "demo-wide-leg-sand-twill",
    ],
  },
];

export const lookbookEntries: LookbookEntry[] = [
  {
    id: "look-01",
    lookNumber: "LOOK 01",
    title: "Concrete Steps / Washed Indigo",
    fitTag: "baggy",
    stylingNote: "Oversized heavyweight tee paired with generous baggy drape over low-profile white sneakers.",
    image: "/images/hero-1.jpg",
    alt: "Look 01 placeholder — dark concrete baggy denim styling",
    productSlug: "demo-baggy-denim-washed-indigo",
  },
  {
    id: "look-02",
    lookNumber: "LOOK 02",
    title: "Courtyard Shadow / Wide Indigo",
    fitTag: "wide-leg",
    stylingNote: "Clean off-white boxy tee balancing a full-length wide-leg silhouette.",
    image: "/images/hero-2.jpg",
    alt: "Look 02 placeholder — wide-leg indigo styling in concrete courtyard",
    productSlug: "demo-wide-leg-deep-indigo",
  },
  {
    id: "look-03",
    lookNumber: "LOOK 03",
    title: "Raw Pillars / Charcoal Baggy",
    fitTag: "baggy",
    stylingNote: "Monochrome dark charcoal wash anchored by sharp white footwear.",
    image: "/images/fit-baggy.jpg",
    alt: "Look 03 placeholder — charcoal baggy pants striding past concrete",
    productSlug: "demo-baggy-denim-charcoal",
  },
  {
    id: "look-04",
    lookNumber: "LOOK 04",
    title: "Stairwell Classic / Vintage Straight",
    fitTag: "straight",
    stylingNote: "Relaxed straight leg with clean vertical fall for daily urban rotation.",
    image: "/images/fit-straight.jpg",
    alt: "Look 04 placeholder — vintage blue straight leg denim on steps",
    productSlug: "demo-straight-denim-vintage-blue",
  },
  {
    id: "look-05",
    lookNumber: "LOOK 05",
    title: "Architectural Light / Concrete Sand",
    fitTag: "wide-leg",
    stylingNote: "High-contrast warm ecru wide leg breaking up dark layered tops.",
    image: "/images/fit-wide.jpg",
    alt: "Look 05 placeholder — warm ecru wide-leg pants against dark concrete",
    productSlug: "demo-wide-leg-sand-twill",
  },
  {
    id: "look-06",
    lookNumber: "LOOK 06",
    title: "Dusk Silence / Espresso Rotation",
    fitTag: "baggy",
    stylingNote: "Muted dark tops paired with grounded streetwear proportions at dusk.",
    image: "/images/story-portrait.jpg",
    alt: "Look 06 placeholder — dusk concrete editorial portrait",
    productSlug: "demo-baggy-pants-espresso",
  },
];

export const journalArticles: JournalArticle[] = [
  {
    id: "journal-fit-architecture",
    slug: "understanding-streetwear-fit-architecture",
    category: "FIT GUIDE",
    title: "Baggy vs. Straight vs. Wide Leg: How Proportion Changes Everything",
    excerpt:
      "A visual breakdown of leg opening, thigh volume, and footwear stacking across LUXIANO's three foundational pant silhouettes.",
    readTime: "3 min read · Editorial Preview",
    coverImage: "/images/gallery-rack.jpg",
    coverAlt: "Denim rack visual placeholder",
    isEditorialPreview: true,
    sections: [
      {
        heading: "Why Silhouette Comes First",
        paragraphs: [
          "Before wash or styling, proportion defines the attitude of an outfit. Two pairs of pants in the exact same fabric communicate completely different energy depending on how they move from hip to sneaker.",
        ],
      },
      {
        heading: "Choosing Your Everyday Cut",
        paragraphs: [
          "Baggy delivers generous volume through the thigh with an intentional break over chunky footwear. Straight keeps a clean, structured column that pairs effortlessly with hoodies, overshirts, or fitted tees. Wide Leg carries uninterrupted width all the way to the hem for maximum architectural presence.",
        ],
      },
    ],
  },
  {
    id: "journal-styling-dark-monochrome",
    slug: "styling-deep-black-concrete-and-burgundy",
    category: "STYLE NOTES",
    title: "Building a High-Contrast Urban Uniform Around Neutral Denim",
    excerpt:
      "How deep black, washed charcoal, warm ecru, and restrained burgundy accents create a sharp, repeatable wardrobe.",
    readTime: "3 min read · Editorial Preview",
    coverImage: "/images/hero-2.jpg",
    coverAlt: "Urban monochrome denim styling placeholder",
    isEditorialPreview: true,
    sections: [
      {
        heading: "Restraint Creates Presence",
        paragraphs: [
          "Strong streetwear rarely depends on loud graphics everywhere. Grounding an outfit in heavyweight dark denim or warm ecru lets cut, texture, and posture do the work.",
        ],
      },
      {
        heading: "Pairing Washes With Footwear",
        paragraphs: [
          "Crisp white sneakers bring sharp contrast beneath jet black and espresso washes, while tonal dark footwear extends the vertical line of warm ecru and vintage indigo cuts.",
        ],
      },
    ],
  },
  {
    id: "journal-brand-world",
    slug: "beyond-denim-building-the-luxiano-visual-world",
    category: "BRAND CULTURE",
    title: "Not Just What You Wear: Inside the LUXIANO Design Language",
    excerpt:
      "An inside look at the typography, brutalist photography, and disciplined color palette shaping LUXIANO's digital flagship.",
    readTime: "2 min read · Editorial Preview",
    coverImage: "/images/banner-denim-macro.jpg",
    coverAlt: "Macro dark denim and burgundy woven detail placeholder",
    isEditorialPreview: true,
    sections: [
      {
        heading: "Designed for Growth",
        paragraphs: [
          "LUXIANO starts with bold men's pants and denim, while our visual identity is engineered to scale cleanly into future collections, campaigns, and apparel drops without losing its core attitude.",
        ],
      },
    ],
  },
];
