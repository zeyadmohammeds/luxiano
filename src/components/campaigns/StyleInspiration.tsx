import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { lookbookEntries } from "@/data/editorial";
import { Reveal } from "@/components/ui/Reveal";

export function StyleInspiration() {
  const featuredLooks = lookbookEntries.slice(0, 3);

  return (
    <section
      aria-labelledby="style-inspiration-heading"
      className="border-b border-[#F0ECE5]/10 bg-[#090909] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-[#F0ECE5]/10 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 h-[2px] w-12 bg-[#741E25]" aria-hidden="true" />
              <h2
                id="style-inspiration-heading"
                className="display-slant text-4xl text-[#F0ECE5] sm:text-5xl"
              >
                STYLE INSPIRATION
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#A5A19C]">
                Editorial street looks pairing bold silhouettes with minimalist
                layers. Click any look to jump straight to the silhouette.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/style-guide"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#741E25] px-5 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Find Your Fit</span>
              </Link>
              <Link
                href="/lookbook"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#F0ECE5]/25 px-5 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:border-[#F0ECE5]"
              >
                <span>Full Lookbook</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredLooks.map((look) => (
            <Link
              key={look.id}
              href={`/product/${look.productSlug}`}
              className="group relative aspect-[4/5] overflow-hidden border border-[#F0ECE5]/10 bg-[#171717]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={look.image}
                alt={look.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A82C36]">
                  {look.lookNumber}
                </span>
                <h3 className="display-headline mt-1 text-2xl text-[#F0ECE5]">
                  {look.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5A19C]">
                  {look.stylingNote}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
