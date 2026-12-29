"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { heroSlides } from "@/data/heroSlides";

export function HeroCampaign() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const activeSlide = heroSlides[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 8500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      dir="ltr"
      aria-label="LUXIANO Hero Campaign"
      className="relative isolate flex min-h-[68svh] w-full items-center overflow-hidden bg-[#090909] sm:min-h-[72svh] lg:h-[78svh] lg:min-h-[580px] lg:max-h-[760px]"
    >
      {/* Parallax Editorial Background Photography */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.03 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              className={`h-full w-full object-cover ${activeSlide.objectPosition ?? "object-center"}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic dark scrim preserving crisp editorial legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/70 to-[#090909]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/40"
        />
      </motion.div>

      {/* Scroll-Driven Parallax Foreground Container */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pb-8 pt-10 sm:px-6 sm:pb-10 lg:px-10 lg:pb-10 lg:pt-12"
      >
        <div className="my-auto max-w-2xl py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Brand Mark Line */}
              <p className="display-slant mb-2 text-lg tracking-[0.14em] text-[#A82C36] sm:text-xl">
                {activeSlide.eyebrow}
              </p>

              {/* Dominant Campaign Headline — Pure Editorial Weight */}
              <h1 className="display-slant text-[clamp(3.4rem,11vw,7.25rem)] text-[#F0ECE5]">
                {activeSlide.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              {/* Supporting Tagline */}
              <p className="mt-5 max-w-md text-sm font-medium tracking-wide text-[#F0ECE5]/85 sm:text-base">
                {activeSlide.supportingText}
              </p>

              {/* Single Clear Primary CTA + Subordinate Link */}
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  href={activeSlide.primaryCta.href}
                  className="group inline-flex min-h-[48px] items-center gap-3.5 bg-[#741E25] px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors duration-150 hover:bg-[#8B242D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0ECE5]"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/style-guide"
                  className="border-b border-[#F0ECE5]/35 pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0ECE5]/90 transition-colors hover:border-[#741E25] hover:text-[#F0ECE5]"
                >
                  Compare Fits
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Bar: Scroll to Explore + Subtle Campaign Slider Controls */}
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#F0ECE5]/12 pt-4">
          <a
            href="#shop-by-fit"
            className="group inline-flex items-center gap-2.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A5A19C] transition-colors hover:text-[#F0ECE5] sm:gap-3 sm:tracking-[0.22em]"
          >
            <span className="sm:hidden">Scroll</span>
            <span className="hidden sm:inline">Scroll to explore</span>
            <span className="h-4 w-px bg-[#F0ECE5]/25" aria-hidden="true" />
            <ArrowDown className="h-3.5 w-3.5 text-[#F0ECE5] transition-transform duration-300 group-hover:translate-y-1" />
          </a>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Live progress bar dots */}
            <div className="hidden items-center gap-1.5 sm:flex">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActiveIndex(i)}
                  className={`h-[3px] transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-[#741E25]"
                      : "w-3 bg-[#F0ECE5]/25 hover:bg-[#F0ECE5]/50"
                  }`}
                />
              ))}
            </div>

            <div className="text-xs font-semibold tracking-[0.16em] text-[#F0ECE5]">
              <span>{activeSlide.indexLabel}</span>
              <span className="mx-1.5 text-[#A5A19C]/60">/</span>
              <span className="text-[#A5A19C]">
                {String(heroSlides.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous campaign slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F0ECE5]/25 bg-[#090909]/60 text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next campaign slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F0ECE5]/25 bg-[#090909]/60 text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
