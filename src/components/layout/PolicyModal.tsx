"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info, X } from "lucide-react";
import { policyDocuments, siteConfig } from "@/data/siteConfig";
import { useStore } from "@/components/layout/StoreProvider";

export function PolicyModal() {
  const { activePolicy, setActivePolicy } = useStore();
  const doc = activePolicy ? policyDocuments[activePolicy] : null;

  useEffect(() => {
    if (!activePolicy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePolicy, setActivePolicy]);

  return (
    <AnimatePresence>
      {doc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePolicy(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto border border-[#F0ECE5]/14 bg-[#111111] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close panel"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center text-[#A5A19C] transition-colors hover:text-[#F0ECE5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 h-[2px] w-10 bg-[#741E25]" aria-hidden="true" />
            <h2
              id="policy-modal-title"
              className="display-slant text-3xl text-[#F0ECE5]"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A5A19C]">
              {doc.subtitle}
            </p>

            <div className="mt-5 flex items-start gap-2.5 border border-[#741E25]/50 bg-[#481319]/25 p-3.5 text-xs leading-relaxed text-[#F0ECE5]/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A82C36]" />
              <span>{doc.note}</span>
            </div>

            <div className="mt-6 space-y-5">
              {doc.items.map((item) => (
                <div
                  key={item.heading}
                  className="border-b border-[#F0ECE5]/10 pb-4 last:border-b-0"
                >
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#F0ECE5]">
                    {item.heading}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5A19C]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#F0ECE5]/10 pt-5">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:text-[#A82C36]"
              >
                <span>Message {siteConfig.social.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="bg-[#741E25] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
