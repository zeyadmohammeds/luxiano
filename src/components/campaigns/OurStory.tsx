"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function OurStory() {

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="scroll-mt-20 border-b border-[#F0ECE5]/10 bg-[#090909]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* Left: Editorial Streetwear Portrait */}
        <div className="relative min-h-[380px] overflow-hidden bg-[#171717] sm:min-h-[480px] lg:min-h-[600px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/story-portrait.jpg"
            alt="LUXIANO editorial visual placeholder — young model seated on brutalist concrete steps in relaxed dark denim"
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#090909]/40"
          />
        </div>

        {/* Right: Brand Philosophy Panel */}
        <div className="concrete-grain flex flex-col justify-center bg-[#121212] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#741E25]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#A5A19C]">
                OUR STORY
              </span>
            </div>

            <h2
              id="our-story-heading"
              className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl lg:text-[3.4rem]"
            >
              LUXIANO IS MORE THAN JUST A BRAND.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#F0ECE5]/85 sm:text-lg">
              <p>
                It&apos;s about confidence, individuality, and finding your own
                fit.
              </p>
              <p className="text-[#A5A19C]">
                Created for a generation that doesn&apos;t follow the rules. It
                creates its own.
              </p>
            </div>

            {/* Clean Brand Positioning Pillars (no invented history or claims) */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-y border-[#F0ECE5]/10 py-5">
              <div>
                <p className="font-display text-xl uppercase tracking-wider text-[#F0ECE5]">
                  BAGGY
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#A5A19C]">
                  Relaxed volume
                </p>
              </div>
              <div>
                <p className="font-display text-xl uppercase tracking-wider text-[#F0ECE5]">
                  STRAIGHT
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#A5A19C]">
                  Clean structure
                </p>
              </div>
              <div>
                <p className="font-display text-xl uppercase tracking-wider text-[#F0ECE5]">
                  WIDE LEG
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#A5A19C]">
                  Bold drape
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/brand-story"
                className="group inline-flex min-h-[50px] items-center gap-3.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
              >
                <span>READ OUR STORY</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/style-guide"
                className="inline-flex min-h-[50px] items-center border border-[#F0ECE5]/25 px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:border-[#F0ECE5]"
              >
                FIND YOUR FIT
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
