import type { HeroSlide } from "@/types/store";

export const heroSlides: HeroSlide[] = [
  {
    id: "own-the-fit",
    indexLabel: "01",
    eyebrow: "LUXIANO",
    headlineLines: ["OWN", "THE FIT."],
    supportingText: "Premium Style. Unfiltered Attitude.",
    primaryCta: {
      label: "SHOP NOW",
      href: "/shop",
    },
    image: "/images/hero-1.jpg",
    imageAlt:
      "Editorial campaign visual placeholder — young model seated on concrete steps wearing relaxed dark baggy denim",
    objectPosition: "object-[72%_25%] md:object-center",
  },
  {
    id: "built-to-move",
    indexLabel: "02",
    eyebrow: "LUXIANO DENIM",
    headlineLines: ["BUILT TO", "STAND OUT."],
    supportingText: "Relaxed silhouettes engineered for urban presence.",
    primaryCta: {
      label: "EXPLORE COLLECTIONS",
      href: "/collections",
    },
    image: "/images/hero-2.jpg",
    imageAlt:
      "Editorial campaign visual placeholder — young model standing in brutalist concrete courtyard wearing wide-leg washed indigo denim",
    objectPosition: "object-[68%_20%] md:object-center",
  },
];
