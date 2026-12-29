import type { FitCategory } from "@/types/store";

export const fitCategories: FitCategory[] = [
  {
    id: "fit-baggy",
    slug: "baggy",
    title: "BAGGY PANTS",
    shortTitle: "BAGGY",
    subtitle: "Heavyweight volume with an effortless sneaker stack",
    editorialIntro:
      "Our boldest everyday street silhouette. Engineered with generous ease through the seat, thigh, and knee so the denim stacks naturally over low-tops or chunky sneakers.",
    silhouettePoints: [
      "Relaxed waist and generous thigh volume",
      "Natural stacked break over sneakers",
      "Ideal with boxy tees, hoodies, and cropped outerwear",
    ],
    image: "/images/fit-baggy.jpg",
    alt: "Visual placeholder — charcoal washed baggy denim pants against concrete",
  },
  {
    id: "fit-straight",
    slug: "straight",
    title: "STRAIGHT PANTS",
    shortTitle: "STRAIGHT",
    subtitle: "Structured vertical line built for everyday rotation",
    editorialIntro:
      "Clean, grounded, and endlessly versatile. Straight Pants deliver structured ease from hip to hem without clinging or swallowing your footwear.",
    silhouettePoints: [
      "Balanced ease through hip and thigh",
      "Clean straight vertical fall from knee to hem",
      "Versatile silhouette for minimal or layered street outfits",
    ],
    image: "/images/fit-straight.jpg",
    alt: "Visual placeholder — vintage blue straight-leg denim pants on concrete steps",
  },
  {
    id: "fit-wide-leg",
    slug: "wide-leg",
    title: "WIDE LEG PANTS",
    shortTitle: "WIDE LEG",
    subtitle: "Full architectural drape that owns every silhouette",
    editorialIntro:
      "Unapologetic proportion from top to bottom. Wide Leg Pants maintain an open, architectural column all the way to the hem for unmistakable editorial presence.",
    silhouettePoints: [
      "Full uninterrupted width from upper thigh to hem",
      "Statement drape in motion",
      "High-impact pairing with clean monochrome tops",
    ],
    image: "/images/fit-wide.jpg",
    alt: "Visual placeholder — warm ecru wide-leg streetwear pants against dark concrete",
  },
];
