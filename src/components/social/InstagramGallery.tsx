"use client";

import { ArrowUpRight, Instagram } from "lucide-react";
import { socialGalleryPosts } from "@/data/socialGallery";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/ui/Reveal";

export function InstagramGallery() {
  return (
    <section
      id="social-gallery"
      aria-labelledby="social-gallery-heading"
      className="border-b border-[#F0ECE5]/10 bg-[#0D0D0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity Column */}
          <div className="lg:col-span-3">
            <Reveal>
              <div className="mb-3 h-[2px] w-10 bg-[#741E25]" aria-hidden="true" />
              <h2
                id="social-gallery-heading"
                className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl lg:text-[2.75rem]"
              >
                FOLLOW THE MOVEMENT
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A19C]">
                Real fits, raw street silhouettes, and upcoming drops direct from{" "}
                <span className="font-semibold text-[#F0ECE5]">
                  {siteConfig.social.instagramHandle}
                </span>
                .
              </p>

              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex min-h-[46px] items-center gap-3 border border-[#F0ECE5]/25 bg-[#171717] px-5 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
              >
                <Instagram className="h-4 w-4" />
                <span>{siteConfig.social.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          {/* Right 6-Tile Street Editorial Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {socialGalleryPosts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05} y={14}>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${post.caption} — Open LUXIANO on Instagram`}
                  className="group relative block aspect-square w-full overflow-hidden border border-[#F0ECE5]/10 bg-[#171717] focus-visible:outline-2 focus-visible:outline-[#741E25]"
                >
                  {post.isCrestTile ? (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#7B1113]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/logo.jpg"
                        alt="LUXIANO official brand emblem"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={post.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090909]/65 p-3 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Instagram className="h-5 w-5 text-[#F0ECE5]" />
                        <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
                          View on IG
                        </span>
                      </div>
                    </>
                  )}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
