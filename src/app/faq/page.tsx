"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Are the products and prices shown on this site live LUXIANO inventory?",
    a: "No. This digital flagship currently displays clearly labeled demo catalog entries, temporary visual placeholders, and sample EGP pricing ahead of connecting LUXIANO's NestJS backend and official product shoot.",
  },
  {
    q: "What is the difference between Baggy, Straight, and Wide Leg fits?",
    a: "Baggy gives generous room through the thigh with a stacked break over sneakers. Straight offers a clean, structured vertical column from hip to hem. Wide Leg carries full architectural volume all the way to the ankle opening.",
  },
  {
    q: "How does shipping across Egypt work?",
    a: "The storefront supports Egyptian governorate & city selection, EGP currency, and an environment-configurable free shipping threshold. Final courier timelines and shipping rates will publish at launch.",
  },
  {
    q: "Can I pay online or via Cash on Delivery?",
    a: "Checkout is structured for Cash on Delivery and future Egyptian online payment gateways. Online payment remains disabled in preview mode until official provider credentials are connected.",
  },
  {
    q: "Where can I follow real LUXIANO drops today?",
    a: "Follow @luxiano.1 on Instagram for official releases, styling reels, and direct brand updates.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <StoreShell>
      <PageHeader
        eyebrow="HELP CENTER"
        title="FREQUENTLY ASKED QUESTIONS."
        description="Straight answers on silhouettes, demo storefront status, Egypt delivery architecture, and official brand channels."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="divide-y divide-[#F0ECE5]/10 border-y border-[#F0ECE5]/10">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-[#F0ECE5]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#A5A19C] transition-transform",
                      isOpen && "rotate-180 text-[#741E25]"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-[#A5A19C]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </StoreShell>
  );
}
