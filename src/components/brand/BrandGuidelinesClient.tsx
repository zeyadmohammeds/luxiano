"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
  User,
  X,
} from "lucide-react";
import {
  brandColors,
  breakpoints,
  motionTokens,
  radiusScale,
  spacingScale,
  typographyScale,
} from "@/design-system/tokens";
import { LuxianoCrest, LuxianoLogo } from "@/components/ui/LuxianoLogo";
import { demoProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { NESTJS_API_MODULES } from "@/services/api/contracts";
import { cn } from "@/lib/utils";

const manualSections = [
  { id: "foundation", label: "01. Foundation" },
  { id: "logo", label: "02. Logo System" },
  { id: "colors", label: "03. Color System" },
  { id: "typography", label: "04. Typography" },
  { id: "components", label: "05. UI Components" },
  { id: "photography", label: "06. Photography & Art" },
  { id: "system", label: "07. Layout, Motion & A11y" },
  { id: "usage", label: "08. Do's & Don'ts" },
  { id: "architecture", label: "09. Platform Readiness" },
];

export function BrandGuidelinesClient() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [logoBg, setLogoBg] = useState<"deep" | "burgundy" | "light">("deep");
  const [specimenText, setSpecimenText] = useState("OWN THE FIT.");
  const [specimenWeight, setSpecimenWeight] = useState<400 | 500 | 600 | 700 | 800>(600);
  const [comboBg, setComboBg] = useState("#090909");
  const [comboFg, setComboFg] = useState("#F0ECE5");
  const [comboAccent, setComboAccent] = useState("#741E25");

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1800);
  };

  const sampleProduct = demoProducts[0];

  return (
    <div className="min-h-screen bg-[#090909] text-[#F0ECE5]">
      {/* Standalone Internal Brand Manual Top Bar (intentionally separate from store nav) */}
      <header className="sticky top-0 z-40 border-b border-[#F0ECE5]/10 bg-[#090909]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <LuxianoLogo size="sm" />
            <span className="hidden h-4 w-px bg-[#F0ECE5]/20 sm:block" />
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.22em] text-[#A5A19C] sm:block">
              Brand Guidelines &amp; Design System v1.0
            </span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#F0ECE5]/20 bg-[#171717] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Flagship</span>
          </Link>
        </div>
      </header>

      {/* Cover Banner */}
      <section className="concrete-grain border-b border-[#F0ECE5]/10 bg-[#101010] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#741E25]" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#A82C36]">
              INTERNAL DIGITAL BRAND MANUAL
            </span>
          </div>
          <h1 className="display-slant max-w-4xl text-[clamp(3rem,8.5vw,6.75rem)] text-[#F0ECE5]">
            LUXIANO IDENTITY SYSTEM.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A5A19C] sm:text-lg">
            The authoritative reference for LUXIANO&apos;s visual identity,
            typography architecture, color tokens, photographic art direction,
            and interactive e-commerce components — built to scale from denim
            into a complete streetwear fashion label.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#F0ECE5]/10 pt-8 sm:grid-cols-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A19C]">
                Positioning
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F0ECE5]">
                Premium Style. Unfiltered Attitude.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A19C]">
                Primary Campaign
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F0ECE5]">
                OWN THE FIT.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A19C]">
                Secondary Statement
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F0ECE5]">
                Not Just What You Wear. Who You Are.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A19C]">
                Brand Direction
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F0ECE5]">
                Bold Streetwear × Urban Culture
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Manual Grid with Sticky Sidebar Index */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Brand guidelines sections"
            className="flex gap-2 overflow-x-auto pb-3 lg:sticky lg:top-24 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
          >
            <p className="mb-2 hidden text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5A19C] lg:block">
              Contents
            </p>
            {manualSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 border border-[#F0ECE5]/10 bg-[#121212] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A5A19C] transition-colors hover:border-[#741E25] hover:text-[#F0ECE5] lg:border-0 lg:border-l-2 lg:border-transparent lg:bg-transparent lg:px-3 lg:py-2 lg:hover:border-[#741E25] lg:hover:bg-[#141414]"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="space-y-20 lg:col-span-9">
          {/* 01. FOUNDATION */}
          <section id="foundation" className="scroll-mt-24 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                01 — Brand Strategy
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                POSITIONING, PERSONALITY &amp; VALUES
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  title: "Confidence",
                  body: "Strong silhouettes, high-contrast visual hierarchy, and unapologetic typography that never whispers.",
                },
                {
                  title: "Individuality",
                  body: "Built for youth culture that writes its own dress code rather than borrowing corporate luxury clichés.",
                },
                {
                  title: "Architectural Restraint",
                  body: "Dark concrete surfaces and disciplined burgundy accents ensure boldness always feels premium, never loud or cheap.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-[#F0ECE5]/10 bg-[#121212] p-6"
                >
                  <div className="mb-3 h-[2px] w-8 bg-[#741E25]" />
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A5A19C]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-[#F0ECE5]/10 bg-[#141414] p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A5A19C]">
                Expansion Architecture
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F0ECE5]/90">
                While LUXIANO is anchored today in men&apos;s relaxed pants and
                denim (Baggy, Straight, Wide Leg), the identity, grid, and
                taxonomy are engineered to support future seasonal collections,
                tops, outerwear, accessories, and collaborations without
                re-branding.
              </p>
            </div>
          </section>

          {/* 02. LOGO SYSTEM */}
          <section id="logo" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                  02 — Brand Marks
                </p>
                <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                  LOGO SYSTEM &amp; CLEAR SPACE
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "deep", label: "Deep Black" },
                    { id: "burgundy", label: "Burgundy" },
                    { id: "light", label: "Off White" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setLogoBg(mode.id)}
                    className={cn(
                      "px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors",
                      logoBg === mode.id
                        ? "bg-[#741E25] text-[#F0ECE5]"
                        : "border border-[#F0ECE5]/15 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5]"
                    )}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#A5A19C]">
              Official LUXIANO brand emblem backed directly by{" "}
              <code className="text-[#F0ECE5]">public/images/logo.jpg</code>{" "}
              (crimson `#7B1113` ground, warm champagne `#E2CAA7` interlocking LU
              monogram, bold LUXIANO wordmark, and &ldquo;OWN THE LUXURY&rdquo;
              tagline) alongside precision monochrome vector variants.
            </p>

            {/* Interactive Logo Surface Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  title: "Official Master Logo (logo.jpg)",
                  render: () => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src="/images/logo.jpg"
                      alt="Official LUXIANO Logo"
                      className="h-32 w-32 border border-[#E2CAA7]/25 object-cover shadow-xl"
                    />
                  ),
                },
                {
                  title: "Standalone LU Monogram (Vector)",
                  render: (lightSurface: boolean) => (
                    <LuxianoCrest
                      className={cn(
                        "h-16",
                        lightSurface ? "text-[#090909]" : "text-[#E2CAA7]"
                      )}
                    />
                  ),
                },
                {
                  title: "Wordmark + Official Tagline",
                  render: (lightSurface: boolean) => (
                    <span
                      className={cn(
                        "flex flex-col items-center text-center",
                        lightSurface ? "text-[#090909]" : "text-[#F0ECE5]"
                      )}
                    >
                      <span className="text-2xl font-bold uppercase tracking-[0.34em]">
                        LUXIANO
                      </span>
                      <span
                        className={cn(
                          "mt-2 text-[9px] font-semibold uppercase tracking-[0.32em]",
                          lightSurface ? "text-[#481319]" : "text-[#E2CAA7]"
                        )}
                      >
                        OWN THE LUXURY
                      </span>
                    </span>
                  ),
                },
              ].map((variant) => {
                const isLight = logoBg === "light";
                return (
                  <div
                    key={variant.title}
                    className="border border-[#F0ECE5]/12"
                  >
                    <div
                      className={cn(
                        "flex h-44 items-center justify-center p-6 transition-colors",
                        logoBg === "deep" && "bg-[#090909]",
                        logoBg === "burgundy" && "bg-[#741E25]",
                        logoBg === "light" && "bg-[#F0ECE5]"
                      )}
                    >
                      {variant.render(isLight)}
                    </div>
                    <div className="border-t border-[#F0ECE5]/10 bg-[#121212] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                      {variant.title}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clear Space, Min Size & Favicon */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Clear Space Rule
                </p>
                <div className="my-4 flex items-center justify-center border border-dashed border-[#741E25]/70 bg-[#090909] p-6">
                  <div className="border border-[#F0ECE5]/20 p-3">
                    <LuxianoCrest className="h-9 text-[#F0ECE5]" />
                  </div>
                </div>
                <p className="text-xs text-[#A5A19C]">
                  Maintain clear space equal to at least 0.5× crest height on all
                  four sides.
                </p>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Minimum Digital Size
                </p>
                <ul className="mt-4 space-y-2.5 text-xs text-[#A5A19C]">
                  <li className="flex justify-between border-b border-[#F0ECE5]/8 pb-2">
                    <span>Primary Horizontal</span>
                    <span className="font-semibold text-[#F0ECE5]">112px wide</span>
                  </li>
                  <li className="flex justify-between border-b border-[#F0ECE5]/8 pb-2">
                    <span>Crest Symbol</span>
                    <span className="font-semibold text-[#F0ECE5]">24px height</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Woven Garment Label</span>
                    <span className="font-semibold text-[#F0ECE5]">18mm height</span>
                  </li>
                </ul>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Favicon &amp; App Icon
                </p>
                <div className="my-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center border border-[#741E25] bg-[#090909]">
                    <LuxianoCrest className="h-9 text-[#F0ECE5]" />
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center bg-[#741E25]">
                    <LuxianoCrest className="h-6 text-[#F0ECE5]" />
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center border border-[#F0ECE5]/20 bg-[#090909]">
                    <LuxianoCrest className="h-5 text-[#F0ECE5]" />
                  </div>
                </div>
                <p className="text-xs text-[#A5A19C]">
                  Implemented as scalable SVG in{" "}
                  <code className="text-[#F0ECE5]">src/app/icon.svg</code>.
                </p>
              </div>
            </div>
          </section>

          {/* 03. COLOR SYSTEM */}
          <section id="colors" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                03 — Palette &amp; Tokens
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                COLOR SYSTEM
              </h2>
              <p className="mt-2 text-xs text-[#A5A19C]">
                Click any swatch to copy its HEX value. Burgundy is strictly
                reserved as a high-intent signature accent against dark concrete
                foundations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {brandColors.map((color) => {
                const isCopied = copiedHex === color.hex;
                return (
                  <button
                    key={color.token}
                    type="button"
                    onClick={() => handleCopy(color.hex)}
                    className="group flex flex-col border border-[#F0ECE5]/12 bg-[#121212] text-left transition-colors hover:border-[#741E25]"
                  >
                    <div
                      className="relative h-24 w-full border-b border-[#F0ECE5]/10"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 bg-[#090909]/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F0ECE5]">
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-[#2F6F4E]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            {color.hex}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#F0ECE5]">
                          {color.name}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A82C36]">
                          {color.group}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#A5A19C]">
                        RGB({color.rgb}) · {color.token}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
                        {color.usage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Color Combination Comparator */}
            <div className="border border-[#F0ECE5]/12 bg-[#121212] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                    Interactive Surface Combination Tester
                  </h3>
                  <p className="mt-1 text-xs text-[#A5A19C]">
                    Test approved LUXIANO background, foreground, and accent
                    pairings live.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Dark Flagship", bg: "#090909", fg: "#F0ECE5", acc: "#741E25" },
                    { label: "Charcoal Card", bg: "#171717", fg: "#F0ECE5", acc: "#8B242D" },
                    { label: "Burgundy Campaign", bg: "#481319", fg: "#F0ECE5", acc: "#F0ECE5" },
                    { label: "Light Editorial", bg: "#F0ECE5", fg: "#090909", acc: "#741E25" },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setComboBg(preset.bg);
                        setComboFg(preset.fg);
                        setComboAccent(preset.acc);
                      }}
                      className="border border-[#F0ECE5]/15 bg-[#171717] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F0ECE5] hover:border-[#741E25]"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="mt-5 border border-[#F0ECE5]/15 p-8 transition-colors"
                style={{ backgroundColor: comboBg, color: comboFg }}
              >
                <span
                  className="mb-3 block h-[3px] w-14"
                  style={{ backgroundColor: comboAccent }}
                />
                <p className="display-slant text-4xl sm:text-5xl">
                  PREMIUM STYLE. UNFILTERED ATTITUDE.
                </p>
                <p className="mt-3 max-w-xl text-sm opacity-80">
                  Background {comboBg} · Text {comboFg} · Accent {comboAccent}
                </p>
              </div>
            </div>
          </section>

          {/* 04. TYPOGRAPHY SYSTEM */}
          <section id="typography" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                04 — Type Architecture
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                TYPOGRAPHY &amp; LIVE SPECIMENS
              </h2>
            </div>

            {/* Font Selection Rationale */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                  Display Headline
                </span>
                <p className="display-slant mt-2 text-4xl text-[#F0ECE5]">
                  ANTON
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                  Selected over Oswald/Bebas Neue for its ultra-heavy condensed
                  poster presence. When styled in uppercase italic slant, Anton
                  captures raw streetwear campaign energy at high legibility.
                </p>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                  UI &amp; Commerce Body
                </span>
                <p className="mt-2 text-3xl font-bold tracking-tight text-[#F0ECE5]">
                  Manrope
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                  Modern geometric sans-serif with crisp tabular numerals for
                  EGP prices, generous x-height for mobile readability, and
                  weights 400–800 for disciplined hierarchy.
                </p>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                  Arabic Companion (RTL)
                </span>
                <p
                  dir="rtl"
                  className="mt-2 text-2xl font-bold text-[#F0ECE5]"
                  style={{ fontFamily: "var(--font-arabic)" }}
                >
                  لوكيانو — امتلك الإطلالة
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                  IBM Plex Sans Arabic harmonizes cleanly with Manrope&apos;s
                  geometric proportions and stroke modulation for seamless
                  Egyptian bilingual RTL/LTR experiences.
                </p>
              </div>
            </div>

            {/* Interactive Type Playground */}
            <div className="border border-[#F0ECE5]/12 bg-[#121212] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5]/10 pb-4">
                <div className="flex flex-1 items-center gap-3">
                  <label
                    htmlFor="specimen-input"
                    className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]"
                  >
                    Live Specimen
                  </label>
                  <input
                    id="specimen-input"
                    type="text"
                    value={specimenText}
                    onChange={(e) => setSpecimenText(e.target.value)}
                    className="h-9 flex-1 max-w-sm border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-1">
                  {([400, 500, 600, 700, 800] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setSpecimenWeight(w)}
                      className={cn(
                        "px-2.5 py-1 text-[11px] font-bold",
                        specimenWeight === w
                          ? "bg-[#741E25] text-[#F0ECE5]"
                          : "border border-[#F0ECE5]/12 bg-[#171717] text-[#A5A19C]"
                      )}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <p className="display-slant break-words text-5xl text-[#F0ECE5] sm:text-6xl">
                  {specimenText || "OWN THE FIT."}
                </p>
                <p
                  className="break-words text-2xl text-[#F0ECE5]/90"
                  style={{ fontWeight: specimenWeight }}
                >
                  {specimenText || "OWN THE FIT."} — Manrope ({specimenWeight})
                </p>
              </div>
            </div>

            {/* Complete Typography Scale Table */}
            <div className="divide-y divide-[#F0ECE5]/10 border border-[#F0ECE5]/10 bg-[#121212]">
              {typographyScale.map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-1 gap-4 p-5 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                      {row.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A5A19C]">{row.role}</p>
                    <p className="mt-1.5 font-mono text-[10px] text-[#A5A19C]/80">
                      {row.family} · {row.weight} · {row.size} · LH {row.lineHeight}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <p className={row.className}>{row.sample}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05. UI COMPONENTS */}
          <section id="components" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                05 — Interactive Library
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                BUTTONS, FORMS, NAVIGATION &amp; CARDS
              </h2>
            </div>

            {/* Buttons */}
            <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
                Button Hierarchy
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                >
                  <span>Primary CTA</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#F0ECE5]/25 bg-[#171717] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:border-[#F0ECE5]"
                >
                  Secondary Outline
                </button>
                <button
                  type="button"
                  className="inline-flex min-h-[48px] items-center gap-2 border-b border-[#F0ECE5]/40 px-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:border-[#741E25]"
                >
                  Editorial Link
                  <ArrowRight className="h-3.5 w-3.5 text-[#A82C36]" />
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-[48px] cursor-not-allowed border border-[#F0ECE5]/10 bg-[#171717] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#A5A19C]/50"
                >
                  Disabled State
                </button>
              </div>
            </div>

            {/* Form Controls & Navigation Preview */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-4 border border-[#F0ECE5]/10 bg-[#121212] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
                  Form Controls
                </p>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Default Input
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="Cairo — New Cairo"
                    className="h-11 w-full border border-[#F0ECE5]/20 bg-[#090909] px-3.5 text-xs text-[#F0ECE5]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C43B3B]">
                    Validation Error State
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="019-invalid"
                    className="h-11 w-full border border-[#C43B3B] bg-[#090909] px-3.5 text-xs text-[#F0ECE5]"
                  />
                  <p className="mt-1 text-[11px] text-[#C43B3B]">
                    Enter a valid Egyptian mobile number (010 / 011 / 012 / 015).
                  </p>
                </div>
              </div>

              <div className="space-y-4 border border-[#F0ECE5]/10 bg-[#121212] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
                  Icon System (Lucide · 1.75px Stroke)
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { icon: Search, label: "Search" },
                    { icon: User, label: "Account" },
                    { icon: ShoppingBag, label: "Bag" },
                    { icon: Heart, label: "Wishlist" },
                    { icon: SlidersHorizontal, label: "Filters" },
                    { icon: Truck, label: "Shipping" },
                    { icon: Menu, label: "Drawer" },
                    { icon: X, label: "Dismiss" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center gap-2 border border-[#F0ECE5]/8 bg-[#090909] p-3"
                    >
                      <Icon className="h-4 w-4 text-[#F0ECE5]" strokeWidth={1.75} />
                      <span className="text-[10px] uppercase tracking-wider text-[#A5A19C]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Product Card Specimen */}
            <div className="border border-[#F0ECE5]/10 bg-[#121212] p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
                Live Product Card Component
              </p>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div className="max-w-xs md:col-span-5">
                  <ProductCard product={sampleProduct} />
                </div>
                <div className="space-y-3 text-xs leading-relaxed text-[#A5A19C] md:col-span-7">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                    Card Anatomy Rules
                  </p>
                  <ul className="list-disc space-y-2 pl-4">
                    <li>Consistent 4:5 portrait framing over raw brutalist concrete backgrounds.</li>
                    <li>Top-left burgundy badge for NEW drops; top-right tactile wishlist button.</li>
                    <li>Hover reveals secondary angle + inline Quick Add size matrix (`30 / 32 / 34 / 36`) &amp; Quick View trigger.</li>
                    <li>Interactive color swatch dots switch the live preview image without page navigation.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 06. PHOTOGRAPHY & ART DIRECTION */}
          <section id="photography" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                06 — Visual Language
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                PHOTOGRAPHY &amp; CAMPAIGN ART DIRECTION
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  img: "/images/hero-1.jpg",
                  title: "Campaign Hero",
                  rule: "16:9 widescreen, subject anchored right, dark negative concrete space left for display headlines.",
                },
                {
                  img: "/images/product-baggy-indigo.jpg",
                  title: "Catalog Lookbook",
                  rule: "4:5 waist-down concrete framing with identical camera distance so silhouettes compare honestly.",
                },
                {
                  img: "/images/banner-denim-macro.jpg",
                  title: "Texture Macro",
                  rule: "Extreme close-up weave grain with restrained burgundy accent fading into deep obsidian.",
                },
              ].map((item) => (
                <div key={item.title} className="border border-[#F0ECE5]/10 bg-[#121212]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5A19C]">
                      {item.rule}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 07. SPACING, RADII, MOTION, RESPONSIVE & A11Y */}
          <section id="system" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                07 — Technical System
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                SPACING, RADII, MOTION &amp; ACCESSIBILITY
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Spacing Scale
                </p>
                <div className="space-y-2.5">
                  {spacingScale.map((s) => (
                    <div key={s.token} className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#F0ECE5]">{s.token}</span>
                      <span className="text-[#A5A19C]">{s.value} — {s.use}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Border Radii &amp; Motion
                </p>
                <div className="space-y-3 text-xs">
                  {radiusScale.map((r) => (
                    <div key={r.name} className="border-b border-[#F0ECE5]/8 pb-2">
                      <p className="font-semibold text-[#F0ECE5]">
                        {r.name} ({r.value})
                      </p>
                      <p className="mt-0.5 text-[#A5A19C]">{r.usage}</p>
                    </div>
                  ))}
                  <div className="pt-1">
                    <p className="font-semibold text-[#F0ECE5]">Motion Curve</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A5A19C]">
                      cubic-bezier({motionTokens.easingPrimary.join(", ")})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Responsive Breakpoints
                </p>
                <div className="space-y-2.5 text-xs">
                  {breakpoints.map((bp) => (
                    <div key={bp.name} className="border-b border-[#F0ECE5]/8 pb-2 last:border-0">
                      <span className="font-semibold text-[#F0ECE5]">{bp.name}</span>{" "}
                      <span className="font-mono text-[#A82C36]">({bp.range})</span>
                      <p className="mt-0.5 text-[#A5A19C]">{bp.grid}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#F0ECE5]/10 bg-[#121212] p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  Accessibility &amp; RTL Standards
                </p>
                <ul className="list-disc space-y-2 pl-4 text-xs leading-relaxed text-[#A5A19C]">
                  <li>WCAG AA contrast across #F0ECE5 on #090909 (&gt;16:1) and #F0ECE5 on #741E25 (&gt;8.4:1).</li>
                  <li>Keyboard-accessible dialogs, Escape dismissal, and visible focus outlines.</li>
                  <li>Global <code className="text-[#F0ECE5]">useReducedMotion()</code> compliance on parallax and reveals.</li>
                  <li>Full EN/AR <code className="text-[#F0ECE5]">dir=&quot;ltr|rtl&quot;</code> toggle powered by IBM Plex Sans Arabic.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 08. DO'S & DON'TS */}
          <section id="usage" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                08 — Governance
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                CORRECT &amp; INCORRECT USAGE
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-[#2F6F4E]/50 bg-[#121212] p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#55B382]">
                  <Check className="h-4 w-4" />
                  DO — Preserve Brand Discipline
                </p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#F0ECE5]/85">
                  <li>Use Deep Black (#090909) and Charcoal (#171717) as the dominant visual foundation.</li>
                  <li>Reserve LUXIANO Burgundy (#741E25) for primary CTAs, active tabs, and signature accents.</li>
                  <li>Keep corners sharp (0px) and borders hairline-thin for an architectural look.</li>
                  <li>Use real concrete, industrial, and street editorial photography.</li>
                </ul>
              </div>

              <div className="border border-[#C43B3B]/50 bg-[#121212] p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E06464]">
                  <X className="h-4 w-4" />
                  DON&apos;T — Dilute the Identity
                </p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#A5A19C]">
                  <li>Never stretch, drop-shadow, or apply rainbow gradients to the LUXIANO crest.</li>
                  <li>Avoid pill-rounded SaaS cards, colorful pastel backgrounds, or heavy glassmorphism.</li>
                  <li>Never present generated or placeholder stock photos as live LUXIANO inventory.</li>
                  <li>Never fabricate founding dates, fake reviews, or unverified garment materials.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 09. PLATFORM & BACKEND READINESS */}
          <section id="architecture" className="scroll-mt-24 space-y-6 border-t border-[#F0ECE5]/10 pt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                09 — Integration Contract
              </p>
              <h2 className="display-headline mt-2 text-4xl text-[#F0ECE5]">
                NESTJS MONOLITH &amp; ADMIN READINESS
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
                Typed frontend contracts in{" "}
                <code className="text-[#F0ECE5]">src/services/api/</code> map
                1:1 to the planned NestJS + PostgreSQL + Prisma modular monolith
                (zero microservices, zero premature infrastructure).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {NESTJS_API_MODULES.map((mod) => (
                <div
                  key={mod.module}
                  className="border border-[#F0ECE5]/10 bg-[#121212] p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                    {mod.module}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#A82C36]">
                    {mod.basePath}
                  </p>
                  <ul className="mt-2.5 space-y-1 font-mono text-[10px] text-[#A5A19C]">
                    {mod.endpoints.map((ep) => (
                      <li key={ep}>{ep}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
