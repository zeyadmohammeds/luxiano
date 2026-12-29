"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe, Instagram, X } from "lucide-react";
import { primaryNavItems, shopDropdownLinks } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { LuxianoLogo } from "@/components/ui/LuxianoLogo";
import { useStore } from "@/components/layout/StoreProvider";

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenuDrawer({ isOpen, onClose }: MobileMenuDrawerProps) {
  const { locale, toggleLocale, setIsSearchOpen } = useStore();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-[86%] max-w-sm flex-col border-r border-[#F0ECE5]/10 bg-[#090909]"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#F0ECE5]/10 px-5">
              <LuxianoLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center text-[#A5A19C] transition-colors hover:text-[#F0ECE5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <nav className="flex flex-col gap-1">
                {primaryNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between border-b border-[#F0ECE5]/8 py-3.5 font-display text-2xl uppercase tracking-wider text-[#F0ECE5] transition-colors hover:text-[#741E25]"
                  >
                    <span>{locale === "ar" ? item.labelAr : item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#A5A19C]" />
                  </Link>
                ))}
              </nav>

              <div className="mt-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A5A19C]">
                  Silhouettes &amp; Guides
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {shopDropdownLinks.slice(1).map((opt) => (
                    <Link
                      key={opt.href}
                      href={opt.href}
                      onClick={onClose}
                      className="border border-[#F0ECE5]/12 bg-[#171717] px-3 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[#F0ECE5] transition-colors hover:border-[#741E25]"
                    >
                      {opt.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setIsSearchOpen(true);
                  }}
                  className="border border-[#F0ECE5]/15 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0ECE5]"
                >
                  Search
                </button>
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="border border-[#F0ECE5]/15 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0ECE5]"
                >
                  Wishlist
                </Link>
                <Link
                  href="/account"
                  onClick={onClose}
                  className="border border-[#F0ECE5]/15 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0ECE5]"
                >
                  Account
                </Link>
              </div>

              <button
                type="button"
                onClick={toggleLocale}
                className="mt-3 flex w-full items-center justify-center gap-2 border border-[#F0ECE5]/15 bg-[#121212] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A5A19C] hover:text-[#F0ECE5]"
              >
                <Globe className="h-3.5 w-3.5 text-[#741E25]" />
                <span>
                  Switch to {locale === "en" ? "العربية (RTL)" : "English (LTR)"}
                </span>
              </button>
            </div>

            <div className="border-t border-[#F0ECE5]/10 bg-[#121212] px-5 py-4">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#F0ECE5]"
              >
                <span className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-[#741E25]" />
                  {siteConfig.social.instagramHandle}
                </span>
                <span className="text-[#A5A19C]">Follow</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
