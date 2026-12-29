"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";
import { useStore } from "@/components/layout/StoreProvider";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  const { wishlistIds, demoOrders, savedAddresses } = useStore();
  const [authTab, setAuthTab] = useState<"signin" | "register" | "recover">(
    "signin"
  );
  const [notice, setNotice] = useState<string | null>(null);

  const handlePreviewAuth = (e: FormEvent) => {
    e.preventDefault();
    setNotice(
      authTab === "signin"
        ? "Sign-in UI validated. Real JWT / HTTP-only session authentication connects once the NestJS AuthModule is live."
        : authTab === "register"
          ? "Registration UI validated. No account data was transmitted or stored on a server."
          : "Password recovery UI validated. Reset emails will send via the NestJS mailer service at launch."
    );
  };

  return (
    <AccountShell title="ACCOUNT.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { label: "Preview Orders", value: String(demoOrders.length), href: "/account/orders" },
          { label: "Saved Wishlist", value: String(wishlistIds.length), href: "/account/wishlist" },
          { label: "Saved Addresses", value: String(savedAddresses.length), href: "/account/addresses" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="border border-[#F0ECE5]/10 bg-[#121212] p-5 transition-colors hover:border-[#741E25]"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A5A19C]">
              {stat.label}
            </p>
            <div className="mt-2 flex items-end justify-between">
              <span className="display-headline text-4xl text-[#F0ECE5]">
                {stat.value}
              </span>
              <ArrowRight className="h-4 w-4 text-[#A82C36]" />
            </div>
          </Link>
        ))}
      </div>

      {/* Sign In / Register / Recovery Interactive UI */}
      <div className="mt-8 border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8">
        <div className="flex flex-wrap gap-2 border-b border-[#F0ECE5]/10 pb-4">
          {(
            [
              { id: "signin", label: "Sign In" },
              { id: "register", label: "Create Account" },
              { id: "recover", label: "Reset Password" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setAuthTab(tab.id);
                setNotice(null);
              }}
              className={cn(
                "px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]",
                authTab === tab.id
                  ? "bg-[#741E25] text-[#F0ECE5]"
                  : "border border-[#F0ECE5]/12 bg-[#0E0E0E] text-[#A5A19C] hover:text-[#F0ECE5]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handlePreviewAuth} className="mt-6 max-w-md space-y-4">
          {authTab === "register" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your full name"
                className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
            />
          </div>

          {authTab !== "recover" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            className="min-h-[46px] bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            {authTab === "signin"
              ? "Preview Sign In"
              : authTab === "register"
                ? "Preview Registration"
                : "Preview Reset Request"}
          </button>

          {notice && (
            <div className="flex items-start gap-2 border border-[#2F6F4E]/60 bg-[#2F6F4E]/15 p-3.5 text-xs text-[#F0ECE5]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#55B382]" />
              <span>{notice}</span>
            </div>
          )}
        </form>
      </div>
    </AccountShell>
  );
}
