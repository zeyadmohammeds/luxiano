import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { journalArticles } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "LUXIANO Journal — fit architecture notes, urban styling guides, and brand culture.",
};

export default function JournalPage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="EDITORIAL JOURNAL"
        title="THE JOURNAL."
        description="Notes on fit proportion, urban styling, and the visual language shaping LUXIANO."
        badge="Editorial Previews"
        breadcrumbs={[{ label: "Journal" }]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {journalArticles.map((article) => (
            <Link
              key={article.id}
              href={`/journal/${article.slug}`}
              className="group flex flex-col border border-[#F0ECE5]/10 bg-[#121212] transition-colors hover:border-[#741E25]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#171717]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.coverImage}
                  alt={article.coverAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A82C36]">
                    {article.category} · {article.readTime}
                  </span>
                  <h2 className="display-headline mt-2 text-2xl text-[#F0ECE5]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] group-hover:text-[#A82C36]">
                  <span>Read Entry</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StoreShell>
  );
}
