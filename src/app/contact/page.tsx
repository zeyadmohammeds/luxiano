"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Instagram, Info } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/data/siteConfig";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <StoreShell>
      <PageHeader
        eyebrow="CUSTOMER SUPPORT"
        title="CONTACT LUXIANO."
        description="Questions about fits, drops, or collaborations? Reach out directly via our verified Instagram or preview the support inquiry form below."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[#F0ECE5]/12 bg-[#121212] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A82C36]">
              Verified Brand Channel
            </p>
            <h2 className="display-headline mt-2 text-3xl text-[#F0ECE5]">
              INSTAGRAM DIRECT
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A5A19C]">
              The fastest way to reach the LUXIANO team right now is through our
              official Instagram account.
            </p>
            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2.5 bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
            >
              <Instagram className="h-4 w-4" />
              <span>Message {siteConfig.social.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex items-start gap-2.5 border border-[#F0ECE5]/10 bg-[#101010] p-5 text-xs text-[#A5A19C]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#741E25]" />
            <span>
              Official support email, WhatsApp hotline, and support hours will
              be populated via store configuration upon full backend launch.
            </span>
          </div>
        </div>

        <div className="border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8 lg:col-span-7">
          <h2 className="display-headline text-3xl text-[#F0ECE5]">
            SEND AN INQUIRY (PREVIEW)
          </h2>
          {submitted ? (
            <div className="mt-6 flex items-start gap-3 border border-[#2F6F4E]/60 bg-[#2F6F4E]/15 p-5 text-xs text-[#F0ECE5]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#55B382]" />
              <span>
                Form validation succeeded in frontend preview mode. To message
                LUXIANO directly today, please contact{" "}
                <strong>{siteConfig.social.instagramHandle}</strong> on
                Instagram.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                />
              </div>
              <select className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none">
                <option>Fit &amp; Sizing Inquiry</option>
                <option>Order &amp; Delivery Question</option>
                <option>Collaboration / Press</option>
                <option>General Feedback</option>
              </select>
              <textarea
                required
                rows={5}
                placeholder="Write your message..."
                className="w-full border border-[#F0ECE5]/15 bg-[#090909] p-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[48px] bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                Submit Preview Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </StoreShell>
  );
}
