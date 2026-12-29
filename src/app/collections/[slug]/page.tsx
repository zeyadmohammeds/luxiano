import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopCatalogClient } from "@/components/catalog/ShopCatalogClient";
import { collections } from "@/data/collections";
import { getCollectionBySlug } from "@/services/api/client";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found" };
  return {
    title: col.title,
    description: col.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  return (
    <StoreShell>
      <PageHeader
        eyebrow={col.seasonTag}
        title={col.title}
        description={col.description}
        badge="Demo Collection"
        breadcrumbs={[
          { label: "Collections", href: "/collections" },
          { label: col.title },
        ]}
      />
      <ShopCatalogClient initialCollection={col.slug} />
    </StoreShell>
  );
}
