"use client";

import { Truck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getAnnouncementText } from "@/data/siteConfig";
import { useStore } from "@/components/layout/StoreProvider";

export function AnnouncementBar() {
  const { isAnnouncementVisible, dismissAnnouncement, locale } = useStore();
  const message = getAnnouncementText(locale);

  return (
    <AnimatePresence initial={false}>
      {isAnnouncementVisible && (
        <motion.div
          dir={locale === "ar" ? "rtl" : "ltr"}
          initial={{ height: 36, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-50 overflow-hidden border-b border-[#741E25]/60 bg-[#481319] text-[#F0ECE5]"
        >
          <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center px-10 text-center">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
              <Truck
                className="h-3.5 w-3.5 shrink-0 text-[#F0ECE5]/90"
                aria-hidden="true"
              />
              <span className="truncate">{message}</span>
            </p>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#F0ECE5]/70 transition-colors hover:text-[#F0ECE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0ECE5]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
