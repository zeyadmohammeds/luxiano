import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { campaigns } from "@/data/editorial";
import { demoProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const camp = campaigns.find((c) => c.slug === slug);
  if (!camp) return { title: "Campaign Not Found" };
  return { title: camp.title, description: camp.summary };
}

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const camp = campaigns.find((c) => c.slug === slug);
  if (!camp) notFound();

  const featuredProducts = camp.featuredProductSlugs
    .map((s) => demoProducts.find((p) => p.slug === s))
    .filter((p): p is (typeof demoProducts)[number] => Boolean(p));

  return (
    <StoreShell>
      <PageHeader
        eyebrow={camp.subtitle}
        title={camp.title}
        description={camp.summary}
        badge="Editorial Campaign Preview"
        breadcrumbs={[
          { label: "Campaigns", href: "/campaigns" },
          { label: camp.title },
        ]}
      />

      <article className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-[#F0ECE5]/85">
          {camp.editorialBody.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {camp.gallery.map((frame) => (
            <figure
              key={frame.caption}
              className="border border-[#F0ECE5]/10 bg-[#121212]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={frame.image}
                alt={frame.caption}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-4 text-xs text-[#A5A19C]">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {featuredProducts.length > 0 && (
          <section className="mt-16 border-t border-[#F0ECE5]/10 pt-14">
            <h2 className="display-slant mb-8 text-3xl text-[#F0ECE5] sm:text-4xl">
              FEATURED IN THIS CAMPAIGN
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </article>
    </StoreShell>
  );
}
