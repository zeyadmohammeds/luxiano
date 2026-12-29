"use client";

import { Globe } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";
import { useStore } from "@/components/layout/StoreProvider";

export default function AccountSettingsPage() {
  const { locale, toggleLocale, clearCart, clearRecentSearches, showToast } =
    useStore();

  return (
    <AccountShell title="SETTINGS.">
      <div className="space-y-6 border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5]/10 pb-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
              <Globe className="h-4 w-4 text-[#741E25]" />
              Language &amp; Layout Direction (LTR / RTL)
            </p>
            <p className="mt-1 text-xs text-[#A5A19C]">
              Toggle between English (LTR) and Arabic (RTL with IBM Plex Sans
              Arabic) to test bilingual Egyptian layout readiness.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleLocale}
            className="min-h-[44px] bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            Current: {locale === "en" ? "English (LTR)" : "العربية (RTL)"}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
              Reset Local Preview Storage
            </p>
            <p className="mt-1 text-xs text-[#A5A19C]">
              Clear local demo bag items and recent search history stored in
              your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              clearCart();
              clearRecentSearches();
              showToast("Local preview data cleared", "info");
            }}
            className="min-h-[44px] border border-[#F0ECE5]/20 px-5 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:border-[#741E25]"
          >
            Clear Local Session
          </button>
        </div>
      </div>
    </AccountShell>
  );
}
