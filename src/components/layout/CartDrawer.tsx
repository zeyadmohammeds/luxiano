"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";
import { siteConfig } from "@/data/siteConfig";

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const threshold = siteConfig.shipping.freeShippingThresholdEgp;
  const remainingForFreeShipping =
    threshold !== null ? Math.max(0, threshold - cartSubtotal) : null;
  const shippingProgress =
    threshold !== null ? Math.min(100, (cartSubtotal / threshold) * 100) : 0;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F0ECE5]/12 bg-[#0E0E0E]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F0ECE5]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#741E25]" />
                <h2 className="font-display text-2xl uppercase tracking-wider text-[#F0ECE5]">
                  YOUR BAG ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center text-[#A5A19C] transition-colors hover:text-[#F0ECE5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Configurable Shipping Threshold Bar */}
            {threshold !== null && (
              <div className="border-b border-[#F0ECE5]/10 bg-[#141414] px-5 py-3">
                <p className="text-[11px] font-medium text-[#F0ECE5]/90">
                  {remainingForFreeShipping === 0
                    ? "You unlocked the configured free shipping preview threshold."
                    : `Add ${formatEgp(remainingForFreeShipping ?? 0)} more to reach the configured shipping threshold.`}
                </p>
                <div className="mt-2 h-1 w-full bg-[#262626]">
                  <div
                    className="h-full bg-[#741E25] transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#A5A19C]/40" />
                  <p className="mt-4 font-display text-2xl uppercase tracking-wider text-[#F0ECE5]">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A5A19C]">
                    Explore our baggy, straight, and wide-leg demo lineup to
                    preview the LUXIANO bag experience.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 bg-[#741E25] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                  >
                    CONTINUE BROWSING
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cartItems.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3.5 border-b border-[#F0ECE5]/10 pb-4"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-20 shrink-0 border border-[#F0ECE5]/10 object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#F0ECE5]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#A5A19C]">
                              {item.colorName} · Size {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#A5A19C] transition-colors hover:text-[#F0ECE5]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#F0ECE5]/15 bg-[#171717]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="inline-flex h-7 w-7 items-center justify-center text-[#F0ECE5] hover:bg-[#242424]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold text-[#F0ECE5]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="inline-flex h-7 w-7 items-center justify-center text-[#F0ECE5] hover:bg-[#242424]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#F0ECE5]">
                            {formatEgp(item.priceEgp * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-[#F0ECE5]/12 bg-[#121212] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.16em] text-[#A5A19C]">
                    Sample Subtotal
                  </span>
                  <span className="text-lg font-bold text-[#F0ECE5]">
                    {formatEgp(cartSubtotal)}
                  </span>
                </div>

                <p className="mt-2.5 flex items-start gap-2 text-[11px] leading-relaxed text-[#A5A19C]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
                  <span>
                    Frontend preview only. Live checkout and real inventory will
                    connect to the NestJS backend.
                  </span>
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-center bg-[#741E25] text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
                  >
                    PROCEED TO CHECKOUT PREVIEW
                  </Link>
                  <div className="flex gap-2">
                    <Link
                      href="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="flex flex-1 min-h-[40px] items-center justify-center border border-[#F0ECE5]/20 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5] transition-colors hover:border-[#F0ECE5]"
                    >
                      View Full Bag
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="border border-[#F0ECE5]/15 px-4 text-[11px] font-semibold uppercase tracking-wider text-[#A5A19C] transition-colors hover:border-[#F0ECE5]/40 hover:text-[#F0ECE5]"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
