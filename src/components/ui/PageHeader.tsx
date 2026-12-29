import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" dir="ltr" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A5A19C]">
        <li>
          <Link href="/" className="transition-colors hover:text-[#F0ECE5]">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3 opacity-50" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-[#F0ECE5]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[#F0ECE5]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
}

/**
 * Compact architectural inner-page header (keeps vertical footprint tight
 * and eliminates empty dark voids while preserving crisp hierarchy).
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  badge,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section
      dir="ltr"
      className="relative overflow-hidden border-b border-[#F0ECE5]/10 bg-[#0D0D0D] py-7 sm:py-9"
    >
      {/* Subtle architectural burgundy top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#741E25] via-[#741E25]/40 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="h-[2px] w-8 bg-[#741E25]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#A82C36]">
                {eyebrow}
              </span>
              {badge && (
                <span className="border border-[#F0ECE5]/15 bg-[#171717] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A19C]">
                  {badge}
                </span>
              )}
            </div>
            <h1 className="display-slant text-[clamp(2.15rem,4.6vw,3.5rem)] text-[#F0ECE5]">
              {title}
            </h1>
          </div>

          {description && (
            <p className="max-w-xl text-xs leading-relaxed text-[#A5A19C] sm:text-sm lg:pb-1 lg:text-right">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
