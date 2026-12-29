"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";
import { primaryNavItems, shopDropdownLinks } from "@/data/navigation";
import { LuxianoLogo } from "@/components/ui/LuxianoLogo";
import { useStore } from "@/components/layout/StoreProvider";
import { MobileMenuDrawer } from "@/components/navigation/MobileMenuDrawer";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlistIds,
    locale,
    toggleLocale,
    setIsCartOpen,
    setIsSearchOpen,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsShopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        dir={locale === "ar" ? "rtl" : "ltr"}
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-300",
          isScrolled
            ? "border-b border-[#F0ECE5]/10 bg-[#090909]/95 backdrop-blur-md"
            : "border-b border-[#F0ECE5]/5 bg-[#090909]/80 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-10">
          {/* Left: Mobile Trigger + Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center text-[#F0ECE5] transition-colors hover:text-[#741E25] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link
              href="/"
              aria-label="LUXIANO Home"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#741E25]"
            >
              <LuxianoLogo size="md" />
            </Link>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {primaryNavItems.map((item) => {
              const displayLabel = locale === "ar" ? item.labelAr : item.label;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return item.hasDropdown ? (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsShopOpen(true)}
                  onMouseLeave={() => setIsShopOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={isShopOpen}
                    onClick={() => setIsShopOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1.5 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[#F0ECE5]",
                      isActive ? "text-[#F0ECE5]" : "text-[#F0ECE5]/85"
                    )}
                  >
                    <span>{displayLabel}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isShopOpen && "rotate-180 text-[#741E25]"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isShopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full w-64 border border-[#F0ECE5]/12 bg-[#111111] p-2 shadow-2xl"
                      >
                        <div className="mb-1 border-b border-[#F0ECE5]/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A5A19C]">
                          Shop LUXIANO
                        </div>
                        {shopDropdownLinks.map((option) => (
                          <Link
                            key={option.href}
                            href={option.href}
                            onClick={() => setIsShopOpen(false)}
                            className="group flex w-full flex-col items-start px-3 py-2.5 text-left transition-colors hover:bg-[#171717]"
                          >
                            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0ECE5]">
                              {option.label}
                            </span>
                            <span className="mt-0.5 text-[11px] text-[#A5A19C]">
                              {option.subtitle}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[#F0ECE5] after:absolute after:bottom-1 after:left-0 after:h-[2px] after:bg-[#741E25] after:transition-all",
                    isActive
                      ? "text-[#F0ECE5] after:w-full"
                      : "text-[#F0ECE5]/85 after:w-0 hover:after:w-full"
                  )}
                >
                  {displayLabel}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Controls */}
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open command search (Ctrl+K)"
              className="hidden h-8 items-center gap-2 border border-[#F0ECE5]/14 bg-[#121212] px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C] transition-colors hover:border-[#741E25] hover:text-[#F0ECE5] xl:inline-flex"
            >
              <Search className="h-3.5 w-3.5 text-[#F0ECE5]/80" />
              <span>Search</span>
              <kbd className="border border-[#F0ECE5]/15 bg-[#090909] px-1 py-0.5 font-mono text-[9px] text-[#A5A19C]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Toggle English and Arabic navigation"
              className="hidden h-8 items-center border border-[#F0ECE5]/15 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5A19C] transition-colors hover:border-[#741E25] hover:text-[#F0ECE5] sm:inline-flex"
            >
              {locale === "en" ? "AR" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center text-[#F0ECE5]/85 transition-colors hover:text-[#F0ECE5] focus-visible:outline-2 focus-visible:outline-[#741E25] xl:hidden"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistIds.length})`}
              className="relative hidden h-10 w-10 items-center justify-center text-[#F0ECE5]/85 transition-colors hover:text-[#F0ECE5] sm:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#741E25]" />
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Customer account"
              className="inline-flex h-10 w-10 items-center justify-center text-[#F0ECE5]/85 transition-colors hover:text-[#F0ECE5] focus-visible:outline-2 focus-visible:outline-[#741E25]"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="relative inline-flex h-10 w-10 items-center justify-center text-[#F0ECE5]/90 transition-colors hover:text-[#F0ECE5] focus-visible:outline-2 focus-visible:outline-[#741E25]"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 520, damping: 24 }}
                className={cn(
                  "absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center px-1 text-[10px] font-bold leading-none",
                  cartCount > 0
                    ? "bg-[#741E25] text-[#F0ECE5]"
                    : "bg-[#262626] text-[#A5A19C]"
                )}
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenuDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
}
