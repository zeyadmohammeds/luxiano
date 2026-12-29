/**
 * LUXIANO Design System Tokens
 * Single source of truth for brand colors, fluid typography, spacing, surfaces, and motion.
 */

export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  rgb: string;
  role: string;
  usage: string;
  group: "primary" | "surface" | "semantic";
}

export const brandColors: ColorToken[] = [
  {
    name: "Deep Black",
    token: "--color-bg-deep",
    hex: "#090909",
    rgb: "9, 9, 9",
    role: "Primary Canvas",
    usage: "Global page background, editorial hero base, high-contrast footer.",
    group: "primary",
  },
  {
    name: "Charcoal",
    token: "--color-bg-charcoal",
    hex: "#171717",
    rgb: "23, 23, 23",
    role: "Core Surface",
    usage: "Product image frames, secondary editorial panels, interactive cards.",
    group: "primary",
  },
  {
    name: "LUXIANO Burgundy",
    token: "--color-brand-burgundy",
    hex: "#741E25",
    rgb: "116, 30, 37",
    role: "Signature Brand Accent",
    usage: "Primary CTAs, active filter states, NEW badges, woven brand tags.",
    group: "primary",
  },
  {
    name: "Dark Burgundy",
    token: "--color-brand-burgundy-dark",
    hex: "#481319",
    rgb: "72, 19, 25",
    role: "Deep Accent Surface",
    usage: "Announcement bar, editorial scrims, subtle accent containers.",
    group: "primary",
  },
  {
    name: "Off White",
    token: "--color-text-primary",
    hex: "#F0ECE5",
    rgb: "240, 236, 229",
    role: "Primary Foreground",
    usage: "Campaign headlines, primary body copy, active navigation, crest mark.",
    group: "primary",
  },
  {
    name: "Concrete Gray",
    token: "--color-text-muted",
    hex: "#A5A19C",
    rgb: "165, 161, 156",
    role: "Secondary Foreground",
    usage: "Supporting metadata, descriptions, muted labels, inactive links.",
    group: "primary",
  },
  {
    name: "Obsidian Surface",
    token: "--color-bg-surface",
    hex: "#121212",
    rgb: "18, 18, 18",
    role: "Section Surface",
    usage: "Split brand panels, drawers, modals, and secondary sections.",
    group: "surface",
  },
  {
    name: "Elevated Slate",
    token: "--color-bg-elevated",
    hex: "#1E1E1E",
    rgb: "30, 30, 30",
    role: "Elevated Surface",
    usage: "Dropdown menus, hovered cards, form inputs on dark surfaces.",
    group: "surface",
  },
  {
    name: "Crimson Hover",
    token: "--color-brand-burgundy-hover",
    hex: "#8B242D",
    rgb: "139, 36, 45",
    role: "Interactive Accent Hover",
    usage: "Hover state for burgundy CTAs and emphasized campaign typography.",
    group: "surface",
  },
  {
    name: "Hairline Border",
    token: "--color-border-subtle",
    hex: "#262523",
    rgb: "38, 37, 35",
    role: "Structural Divider",
    usage: "1px architectural grid lines, card frames, section dividers.",
    group: "surface",
  },
  {
    name: "Success Moss",
    token: "--color-status-success",
    hex: "#2F6F4E",
    rgb: "47, 111, 78",
    role: "Positive Confirmation",
    usage: "In-stock indicators, form validation success, cart confirmations.",
    group: "semantic",
  },
  {
    name: "Warning Amber",
    token: "--color-status-warning",
    hex: "#B57B2A",
    rgb: "181, 123, 42",
    role: "Caution & Low Stock",
    usage: "Demo preview notices, low stock indicators, pending verification.",
    group: "semantic",
  },
  {
    name: "Error Vermilion",
    token: "--color-status-error",
    hex: "#C43B3B",
    rgb: "196, 59, 59",
    role: "Validation Error",
    usage: "Required checkout field errors, invalid promo code alerts.",
    group: "semantic",
  },
];

export interface TypographyScaleItem {
  name: string;
  role: string;
  family: "Anton" | "Manrope" | "IBM Plex Sans Arabic";
  weight: string;
  size: string;
  lineHeight: string;
  tracking: string;
  transform: string;
  sample: string;
  className: string;
}

export const typographyScale: TypographyScaleItem[] = [
  {
    name: "Display XL",
    role: "Hero campaign statement",
    family: "Anton",
    weight: "400 (Italic Slant)",
    size: "clamp(3.75rem, 11vw, 8.25rem)",
    lineHeight: "0.90",
    tracking: "0.015em",
    transform: "UPPERCASE",
    sample: "OWN THE FIT.",
    className: "display-slant text-[clamp(2.75rem,7vw,5.5rem)]",
  },
  {
    name: "Display Large",
    role: "Full-width campaign banners & editorial covers",
    family: "Anton",
    weight: "400 (Italic Slant)",
    size: "clamp(2.5rem, 6.5vw, 5.25rem)",
    lineHeight: "0.94",
    tracking: "0.02em",
    transform: "UPPERCASE",
    sample: "NOT JUST WHAT YOU WEAR.",
    className: "display-slant text-[clamp(2rem,5vw,3.75rem)]",
  },
  {
    name: "Heading 1",
    role: "Page titles & collection headers",
    family: "Anton",
    weight: "400",
    size: "clamp(2.25rem, 4.5vw, 3.75rem)",
    lineHeight: "0.96",
    tracking: "0.02em",
    transform: "UPPERCASE",
    sample: "NEW ARRIVALS",
    className: "display-headline text-[clamp(2rem,4vw,3.25rem)]",
  },
  {
    name: "Heading 2",
    role: "Section headers & category panels",
    family: "Anton",
    weight: "400",
    size: "clamp(1.75rem, 3vw, 2.5rem)",
    lineHeight: "1.0",
    tracking: "0.025em",
    transform: "UPPERCASE",
    sample: "BAGGY · STRAIGHT · WIDE LEG",
    className: "display-headline text-[clamp(1.5rem,2.6vw,2.25rem)]",
  },
  {
    name: "Heading 3",
    role: "Sub-sections, drawer titles, modal headers",
    family: "Manrope",
    weight: "700",
    size: "1.25rem (20px)",
    lineHeight: "1.3",
    tracking: "0.06em",
    transform: "UPPERCASE",
    sample: "SILHOUETTE ARCHITECTURE",
    className: "text-xl font-bold uppercase tracking-[0.06em]",
  },
  {
    name: "Body Large",
    role: "Editorial intros & brand story copy",
    family: "Manrope",
    weight: "500",
    size: "1.125rem (18px)",
    lineHeight: "1.65",
    tracking: "0em",
    transform: "Sentence case",
    sample:
      "Created for a generation that doesn't follow the rules. It creates its own.",
    className: "text-lg font-medium leading-relaxed",
  },
  {
    name: "Body",
    role: "Standard interface descriptions & editorial paragraphs",
    family: "Manrope",
    weight: "400",
    size: "0.9375rem (15px)",
    lineHeight: "1.65",
    tracking: "0.005em",
    transform: "Sentence case",
    sample:
      "Structured streetwear silhouettes anchored in dark concrete aesthetics and authentic urban movement.",
    className: "text-[15px] leading-relaxed text-[#A5A19C]",
  },
  {
    name: "Body Small",
    role: "Product specifications, support copy, metadata",
    family: "Manrope",
    weight: "400",
    size: "0.8125rem (13px)",
    lineHeight: "1.55",
    tracking: "0.01em",
    transform: "Sentence case",
    sample: "Heavyweight washed cotton denim · Relaxed architectural drape.",
    className: "text-[13px] text-[#A5A19C]",
  },
  {
    name: "Navigation",
    role: "Header links, tabs, filter pills",
    family: "Manrope",
    weight: "600",
    size: "0.75rem–0.8125rem (12–13px)",
    lineHeight: "1",
    tracking: "0.14em",
    transform: "UPPERCASE",
    sample: "SHOP   NEW ARRIVALS   COLLECTIONS   LOOKBOOK",
    className: "text-xs font-semibold uppercase tracking-[0.14em]",
  },
  {
    name: "Button",
    role: "Primary & secondary interactive CTAs",
    family: "Manrope",
    weight: "700",
    size: "0.75rem (12px)",
    lineHeight: "1",
    tracking: "0.20em",
    transform: "UPPERCASE",
    sample: "ADD TO BAG · EXPLORE COLLECTION",
    className: "text-xs font-bold uppercase tracking-[0.2em]",
  },
  {
    name: "Price",
    role: "Currency values in EGP",
    family: "Manrope",
    weight: "700 (Tabular)",
    size: "0.875rem–1.25rem",
    lineHeight: "1.2",
    tracking: "0.02em",
    transform: "Tabular numerals",
    sample: "750 EGP",
    className: "text-base font-bold tabular-nums tracking-[0.02em]",
  },
  {
    name: "Product Label / Caption",
    role: "Badges, demo indicators, breadcrumbs, eyebrows",
    family: "Manrope",
    weight: "600",
    size: "0.6875rem (11px)",
    lineHeight: "1.2",
    tracking: "0.18em",
    transform: "UPPERCASE",
    sample: "NEW DROP · DEMO CATALOG",
    className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A5A19C]",
  },
];

export const spacingScale = [
  { token: "space-1", value: "4px", rem: "0.25rem", use: "Micro gap, icon nudge" },
  { token: "space-2", value: "8px", rem: "0.5rem", use: "Chip gaps, compact stacks" },
  { token: "space-4", value: "16px", rem: "1rem", use: "Card padding, mobile gutter" },
  { token: "space-6", value: "24px", rem: "1.5rem", use: "Grid gap, drawer padding" },
  { token: "space-10", value: "40px", rem: "2.5rem", use: "Desktop container horizontal padding" },
  { token: "space-16", value: "64px", rem: "4rem", use: "Mobile section vertical rhythm" },
  { token: "space-24", value: "96px", rem: "6rem", use: "Desktop section vertical rhythm" },
];

export const radiusScale = [
  {
    name: "Sharp Architectural (Default)",
    value: "0px",
    usage: "Buttons, product frames, drawers, modals, cards — reinforces brutalist streetwear discipline.",
  },
  {
    name: "Micro Bevel",
    value: "2px",
    usage: "Optional subtle focus rings or compact status badges.",
  },
  {
    name: "Full Circle",
    value: "9999px",
    usage: "Strictly reserved for color swatch dots only.",
  },
];

export const motionTokens = {
  easingPrimary: [0.22, 1, 0.36, 1] as const,
  durations: {
    micro: "180ms — button hover, swatch ring, dropdown open",
    transition: "320ms — drawers, modals, filter panel slide",
    editorial: "550–700ms — image hover zoom, scroll reveal, campaign crossfade",
  },
  principles: [
    "Intentional, grounded weight — never bouncy or playful.",
    "Respects prefers-reduced-motion across every scroll and parallax interaction.",
    "Zero layout shift: animate transform and opacity only.",
    "Motion confirms state changes (bag count spring, filter updates, drawer reveal).",
  ],
};

export const breakpoints = [
  { name: "Mobile", range: "< 640px", grid: "2-col product grid, 16px gutter, drawer nav" },
  { name: "Tablet (sm / md)", range: "640px – 1023px", grid: "2–3 col grid, 24px gutter" },
  { name: "Desktop (lg)", range: "1024px – 1279px", grid: "4-col product grid, sticky sidebar filters" },
  { name: "Wide Flagship (xl / 2xl)", range: "≥ 1280px", grid: "1440px max container, 40px gutter" },
];
