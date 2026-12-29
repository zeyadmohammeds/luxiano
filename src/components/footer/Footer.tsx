"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Instagram } from "lucide-react";
import {
  footerDiscoverLinks,
  footerLegalLinks,
  footerShopLinks,
  footerSupportLinks,
} from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { LuxianoLogo } from "@/components/ui/LuxianoLogo";
import { useStore } from "@/components/layout/StoreProvider";

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    showToast("Newsletter signup preview recorded", "info");
  };

  return (
    <footer className="relative overflow-hidden bg-[#090909] text-[#F0ECE5]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <Link href="/" aria-label="LUXIANO Home">
              <LuxianoLogo size="md" showSubtext />
            </Link>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-[#A5A19C]">
              {siteConfig.positioning} Egyptian streetwear built around bold
              silhouettes, urban culture, and unfiltered self-expression.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LUXIANO on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F0ECE5]/15 bg-[#121212] text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#741E25]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-wider text-[#A5A19C] transition-colors hover:text-[#F0ECE5]"
              >
                {siteConfig.social.instagramHandle}
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19C]">
              {footerShopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#F0ECE5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19C]">
              {footerDiscoverLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#F0ECE5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19C]">
              {footerSupportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#F0ECE5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter: JOIN THE MOVEMENT */}
          <div className="lg:col-span-3">
            <h3 className="display-slant text-2xl text-[#F0ECE5]">
              JOIN THE MOVEMENT
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
              Get first access to upcoming drops, lookbooks, and campaign
              releases.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2.5 border border-[#741E25] bg-[#481319]/40 px-4 py-3 text-xs font-medium text-[#F0ECE5]">
                <Check className="h-4 w-4 shrink-0 text-[#F0ECE5]" />
                <span>You&apos;re on the preview list. Backend sync launches soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-h-[46px] w-full border border-[#F0ECE5]/20 bg-[#121212] px-3.5 text-xs text-[#F0ECE5] placeholder:text-[#A5A19C]/70 focus:border-[#741E25] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex min-h-[46px] w-12 shrink-0 items-center justify-center bg-[#741E25] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Positioning Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F0ECE5]/10 pt-6 text-[11px] text-[#A5A19C] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© {new Date().getFullYear()} LUXIANO. All rights reserved.</p>
            {footerLegalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#F0ECE5]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="font-semibold uppercase tracking-[0.26em] text-[#F0ECE5]/70">
            OWN THE FIT.
          </p>
        </div>
      </div>
    </footer>
  );
}
