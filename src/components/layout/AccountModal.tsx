"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, User, X } from "lucide-react";
import { useStore } from "@/components/layout/StoreProvider";
import { demoProducts } from "@/data/products";
import { formatEgp } from "@/lib/format";

export function AccountModal() {
  const {
    isAccountOpen,
    setIsAccountOpen,
    wishlistIds,
    setQuickViewProduct,
  } = useStore();

  useEffect(() => {
    if (!isAccountOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsAccountOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAccountOpen, setIsAccountOpen]);

  const savedProducts = demoProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="account-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAccountOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md border border-[#F0ECE5]/14 bg-[#111111] p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              aria-label="Close account modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center text-[#A5A19C] hover:text-[#F0ECE5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center bg-[#741E25] text-[#F0ECE5]">
                <User className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="account-modal-title"
                  className="display-slant text-2xl text-[#F0ECE5]"
                >
                  LUXIANO ACCOUNT
                </h2>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#A5A19C]">
                  Frontend Preview
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#A5A19C]">
              Customer accounts and saved order history will connect to the
              upcoming NestJS API. For now, your session wishlist is stored
              locally below.
            </p>

            <div className="mt-6 border-t border-[#F0ECE5]/10 pt-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                <Heart className="h-3.5 w-3.5 text-[#741E25]" />
                <span>Saved Demo Items ({savedProducts.length})</span>
              </div>

              {savedProducts.length === 0 ? (
                <p className="mt-3 text-xs text-[#A5A19C]">
                  Tap the heart icon on any product card to save it here.
                </p>
              ) : (
                <ul className="mt-3 max-h-52 space-y-2 overflow-y-auto">
                  {savedProducts.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAccountOpen(false);
                          setQuickViewProduct(item);
                        }}
                        className="flex w-full items-center gap-3 border border-[#F0ECE5]/10 bg-[#171717] p-2 text-left hover:border-[#741E25]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.colors[0].image}
                          alt={item.name}
                          className="h-12 w-10 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#F0ECE5]">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#A5A19C]">
                            {formatEgp(item.priceEgp)} · Demo
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
