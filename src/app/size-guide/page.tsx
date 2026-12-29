import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { fitCategories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "LUXIANO denim fit guide covering Baggy, Straight, and Wide Leg silhouettes.",
};

export default function SizeGuidePage() {
  return (
    <StoreShell>
      <PageHeader
        eyebrow="FIT & MEASUREMENTS"
        title="SIZE GUIDE."
        description="Understand how each LUXIANO cut drapes before choosing your waist size."
        breadcrumbs={[{ label: "Size Guide" }]}
      />

      <section className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-10">
        <div className="flex items-start gap-3 border border-[#741E25]/50 bg-[#481319]/20 p-5 text-xs leading-relaxed text-[#F0ECE5]/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A82C36]" />
          <span>
            Exact garment flat-lay measurements in centimeters (waist, rise,
            thigh, inseam, and hem opening) will sync per SKU from LUXIANO&apos;s
            production catalog API — we intentionally do not publish invented
            sizing charts here.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {fitCategories.map((fit) => (
            <div
              key={fit.id}
              className="border border-[#F0ECE5]/12 bg-[#121212] p-6"
            >
              <div className="mb-3 h-[2px] w-10 bg-[#741E25]" />
              <h2 className="display-headline text-3xl text-[#F0ECE5]">
                {fit.title}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#A5A19C]">
                {fit.editorialIntro}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-4 text-xs text-[#F0ECE5]/85">
                {fit.silhouettePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/style-guide"
            className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            <span>Try Interactive Find Your Fit</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </StoreShell>
  );
}
