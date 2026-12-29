"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Info,
  MapPin,
  Package,
  Settings,
  User,
  UserCheck,
} from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";

const accountNav = [
  { href: "/account", label: "Overview & Auth", icon: UserCheck },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/orders", label: "Order History", icon: Package },
  { href: "/account/addresses", label: "Address Book", icon: MapPin },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export function AccountShell({
  title,
  eyebrow = "MEMBER PORTAL",
  children,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <StoreShell>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        badge="Frontend Preview · NestJS Auth Pending"
        breadcrumbs={[{ label: "Account", href: "/account" }, { label: title }]}
      />

      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mb-8 flex items-start gap-2.5 border border-[#741E25]/50 bg-[#481319]/20 p-4 text-xs text-[#F0ECE5]/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A82C36]" />
          <span>
            Account screens run in clearly labeled frontend demo mode. Real
            authentication, encrypted sessions, and customer records will
            connect via the NestJS Auth &amp; Users modules.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Account sections"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:border lg:border-[#F0ECE5]/10 lg:bg-[#101010] lg:p-3"
            >
              {accountNav.map(({ href, label, icon: Icon }) => {
                const active =
                  href === "/account"
                    ? pathname === "/account"
                    : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors",
                      active
                        ? "bg-[#741E25] text-[#F0ECE5]"
                        : "border border-[#F0ECE5]/10 bg-[#121212] text-[#A5A19C] hover:text-[#F0ECE5] lg:border-0 lg:bg-transparent lg:hover:bg-[#171717]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </StoreShell>
  );
}
