"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";
import { siteConfig } from "@/data/siteConfig";

export function CartPageClient() {
  const {
    cartItems,
    cartSubtotal,
    discountCode,
    discountPercent,
    applyDiscountCode,
    clearDiscountCode,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const threshold = siteConfig.shipping.freeShippingThresholdEgp;
  const freeShippingMet = threshold !== null && cartSubtotal >= threshold;
  const estimatedTotal = Math.max(0, cartSubtotal - discountAmount);

  const handlePromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput("");
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:px-10">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#A5A19C]/40" />
        <h2 className="display-slant mt-5 text-4xl text-[#F0ECE5]">
          YOUR BAG IS EMPTY
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#A5A19C]">
          Explore LUXIANO&apos;s Baggy, Straight, and Wide Leg demo lineup to
          test the bag and Egypt checkout experience.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/style-guide"
            className="inline-flex min-h-[48px] items-center border border-[#F0ECE5]/25 px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:border-[#F0ECE5]"
          >
            Find Your Fit
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Bag Items */}
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between border-b border-[#F0ECE5]/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
              Bag Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})
            </span>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A5A19C] hover:text-[#F0ECE5]"
            >
              Clear Bag
            </button>
          </div>

          <ul className="divide-y divide-[#F0ECE5]/10">
            {cartItems.map((item) => (
              <li key={item.key} className="flex gap-4 py-6 sm:gap-6">
                <Link
                  href={`/product/${item.slug}`}
                  className="h-32 w-24 shrink-0 overflow-hidden border border-[#F0ECE5]/10 bg-[#171717] sm:h-36 sm:w-28"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A82C36]">
                        {item.fitLabel}
                      </span>
                      <Link
                        href={`/product/${item.slug}`}
                        className="mt-0.5 block text-base font-bold text-[#F0ECE5] hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#A5A19C]">
                        Wash: {item.colorName} · Sample Size: {item.size}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-[#A5A19C] hover:text-[#F0ECE5]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#F0ECE5]/15 bg-[#121212]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#1E1E1E]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#1E1E1E]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-base font-bold tabular-nums text-[#F0ECE5]">
                      {formatEgp(item.priceEgp * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C] hover:text-[#F0ECE5]"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Right: Summary & Promo Code */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 border border-[#F0ECE5]/12 bg-[#121212] p-6">
            <h2 className="display-headline text-2xl text-[#F0ECE5]">
              ORDER SUMMARY
            </h2>

            {/* Promo Code Preview */}
            <form onSubmit={handlePromo} className="mt-5">
              <label
                htmlFor="promo-code"
                className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]"
              >
                Discount Code (Try LUXIANO10)
              </label>
              <div className="flex">
                <input
                  id="promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter demo code"
                  className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs uppercase text-[#F0ECE5] placeholder:normal-case placeholder:text-[#A5A19C]/70 focus:border-[#741E25] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#1E1E1E] px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:bg-[#741E25]"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`mt-2 text-[11px] ${
                    promoFeedback.ok ? "text-[#55B382]" : "text-[#E06464]"
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
              {discountCode && (
                <div className="mt-2.5 inline-flex items-center gap-2 border border-[#741E25] bg-[#481319]/30 px-2.5 py-1 text-[11px] font-semibold text-[#F0ECE5]">
                  <Tag className="h-3 w-3" />
                  <span>
                    {discountCode} (-{discountPercent}%)
                  </span>
                  <button
                    type="button"
                    onClick={clearDiscountCode}
                    aria-label="Remove promo code"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </form>

            {/* Totals Breakdown */}
            <div className="mt-6 space-y-3 border-y border-[#F0ECE5]/10 py-5 text-sm">
              <div className="flex justify-between text-[#A5A19C]">
                <span>Sample Subtotal</span>
                <span className="font-semibold tabular-nums text-[#F0ECE5]">
                  {formatEgp(cartSubtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#55B382]">
                  <span>Preview Discount ({discountCode})</span>
                  <span className="font-semibold tabular-nums">
                    -{formatEgp(discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#A5A19C]">
                <span>Shipping</span>
                <span className="text-xs font-medium text-[#F0ECE5]">
                  {freeShippingMet
                    ? "Qualifies for free shipping (configured)"
                    : "Calculated at checkout"}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F0ECE5]/10 pt-3 text-base font-bold text-[#F0ECE5]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatEgp(estimatedTotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#741E25] text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] transition-colors hover:bg-[#8B242D]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#A5A19C]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
              <span>
                Frontend preview cart persisted locally in your browser. Final
                pricing and stock lock connect to NestJS at launch.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
