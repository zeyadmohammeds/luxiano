"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Compact horizontal campaign band with fixed-backdrop denim texture
 * and subtle scroll-linked drift.
 */
export function BrandBanner() {
  const bannerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const headlineX = useTransform(scrollYProgress, [0, 1], ["-1%", "1.5%"]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [3, 8]);

  return (
    <section
      ref={bannerRef}
      dir="ltr"
      aria-label="Brand statement"
      className="relative isolate overflow-hidden border-y border-[#F0ECE5]/12 bg-[#120709]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-right lg:bg-fixed"
        style={{ backgroundImage: 'url("/images/banner-denim-macro.jpg")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#24090D] via-[#1B080B]/88 to-[#090909]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/65 via-transparent to-[#090909]/35" />
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:px-10 lg:py-14">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: headlineX }}
          className="lg:col-span-8"
        >
          <h2 className="display-slant text-[clamp(2.15rem,5.2vw,3.9rem)] leading-[0.94]">
            <span className="block text-[#F0ECE5]">NOT JUST WHAT YOU WEAR.</span>
            <span className="block text-[#A82C36]">WHO YOU ARE.</span>
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-6">
            <p className="max-w-md text-xs font-medium leading-relaxed text-[#F0ECE5]/80 sm:text-sm">
              Heavyweight denim, relaxed proportions, and silhouettes built to
              carry presence on every street.
            </p>

            <Link
              href="/campaigns/not-just-what-you-wear"
              className="group inline-flex shrink-0 items-center gap-2.5 border-b border-[#F0ECE5]/40 pb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:border-[#741E25]"
            >
              <span>View Campaign</span>
              <ArrowRight className="h-4 w-4 text-[#A82C36] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Authentic Woven LUXIANO Patch */}
        <div className="hidden justify-end lg:col-span-4 lg:flex">
          <motion.div
            style={shouldReduceMotion ? undefined : { rotate: badgeRotate }}
            className="border border-[#E2CAA7]/25 bg-[#7B1113] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="border border-dashed border-[#E2CAA7]/40 p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.jpg"
                alt="Official LUXIANO woven emblem"
                className="h-26 w-26 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
