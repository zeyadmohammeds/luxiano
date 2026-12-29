"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, Search, X } from "lucide-react";
import { demoProducts } from "@/data/products";
import { formatEgp } from "@/lib/format";
import { useStore } from "@/components/layout/StoreProvider";

const QUICK_ROUTES = [
  { label: "Shop All Lineup", href: "/shop", tag: "Catalog" },
  { label: "Find Your Fit Guide", href: "/style-guide", tag: "Interactive" },
  { label: "Editorial Lookbook", href: "/lookbook", tag: "Editorial" },
  { label: "Collections Archive", href: "/collections", tag: "Worlds" },
  { label: "Order Tracking", href: "/order-tracking", tag: "Support" },
  { label: "Shopping Bag", href: "/cart", tag: "Bag" },
];

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, recordSearchTerm } = useStore();
  const [query, setQuery] = useState("");

  // Global Ctrl+K / Cmd+K Command Palette Shortcut
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      } else if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return demoProducts.slice(0, 4);
    return demoProducts.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.fitLabel.toLowerCase().includes(q) ||
        item.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          dir="ltr"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-14 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Command search palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-black/82 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl border border-[#F0ECE5]/15 bg-[#101010] shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center border-b border-[#F0ECE5]/12 px-4">
              <Search className="h-4 w-4 text-[#A82C36]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search baggy, straight, wide leg, black, ecru..."
                className="h-14 w-full bg-transparent px-3 text-sm text-[#F0ECE5] placeholder:text-[#A5A19C]/70 focus:outline-none"
              />
              <kbd className="mr-2 hidden border border-[#F0ECE5]/15 bg-[#171717] px-1.5 py-0.5 font-mono text-[10px] text-[#A5A19C] sm:inline-block">
                ESC
              </kbd>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-2 text-[#A5A19C] hover:text-[#F0ECE5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[66vh] overflow-y-auto p-4">
              {/* Quick Jump Navigation */}
              {!query.trim() && (
                <div className="mb-5">
                  <p className="mb-2.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A19C]">
                    <Compass className="h-3 w-3 text-[#741E25]" />
                    Quick Jump
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {QUICK_ROUTES.map((route) => (
                      <Link
                        key={route.href}
                        href={route.href}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center justify-between border border-[#F0ECE5]/10 bg-[#151515] px-3 py-2.5 text-xs font-semibold text-[#F0ECE5] transition-colors hover:border-[#741E25] hover:bg-[#1A1314]"
                      >
                        <span className="truncate">{route.label}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#A5A19C]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A19C]">
                {query.trim()
                  ? `Results (${results.length})`
                  : "Featured Pieces"}
              </p>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#A5A19C]">
                  No demo items match &ldquo;{query}&rdquo;. Try Baggy,
                  Straight, or Wide Leg.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      onClick={() => {
                        if (query.trim()) recordSearchTerm(query);
                        setIsSearchOpen(false);
                      }}
                      className="flex items-center gap-3 border border-[#F0ECE5]/8 bg-[#171717] p-2.5 text-left transition-colors hover:border-[#741E25]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.colors[0].image}
                        alt={item.name}
                        className="h-16 w-14 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#F0ECE5]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#A5A19C]">
                          {item.fitLabel}
                        </p>
                        <p className="mt-1 text-xs font-bold tabular-nums text-[#F0ECE5]">
                          {formatEgp(item.priceEgp)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-[#F0ECE5]/10 pt-3">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#A5A19C]">
                  Tip: Press Ctrl + K anytime
                </span>
                <Link
                  href="/search"
                  onClick={() => {
                    if (query.trim()) recordSearchTerm(query);
                    setIsSearchOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:text-[#A82C36]"
                >
                  <span>Full Search Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
