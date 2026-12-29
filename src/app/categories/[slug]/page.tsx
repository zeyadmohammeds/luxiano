import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopCatalogClient } from "@/components/catalog/ShopCatalogClient";
import { fitCategories } from "@/data/categories";

export function generateStaticParams() {
  return fitCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = fitCategories.find((c) => c.slug === slug);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.title,
    description: cat.editorialIntro,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = fitCategories.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <StoreShell>
      <PageHeader
        eyebrow="SILHOUETTE"
        title={cat.title}
        description={cat.editorialIntro}
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          { label: cat.title },
        ]}
      />

      {/* Fit Architecture Summary Strip */}
      <div className="border-b border-[#F0ECE5]/10 bg-[#121212]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-10">
          {cat.silhouettePoints.map((point) => (
            <div key={point} className="flex items-center gap-2.5 text-xs text-[#F0ECE5]/85">
              <Check className="h-4 w-4 shrink-0 text-[#741E25]" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>

      <ShopCatalogClient initialCategory={cat.slug} />
    </StoreShell>
  );
}
