import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { journalArticles } from "@/data/editorial";

export function generateStaticParams() {
  return journalArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <StoreShell>
      <PageHeader
        eyebrow={`${article.category} · ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Journal", href: "/journal" },
          { label: article.category },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.coverImage}
          alt={article.coverAlt}
          className="mb-10 aspect-[16/9] w-full border border-[#F0ECE5]/10 object-cover"
        />

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="display-headline text-3xl text-[#F0ECE5]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-[#A5A19C]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 border-t border-[#F0ECE5]/10 pt-8">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:text-[#A82C36]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </article>
    </StoreShell>
  );
}
