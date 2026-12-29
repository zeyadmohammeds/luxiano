"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";

export default function AccountOrdersPage() {
  const { demoOrders } = useStore();

  return (
    <AccountShell title="ORDER HISTORY.">
      <div className="space-y-4">
        {demoOrders.map((order) => (
          <div
            key={order.id}
            className="border border-[#F0ECE5]/12 bg-[#121212] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5]/10 pb-4">
              <div>
                <span className="font-mono text-sm font-bold text-[#F0ECE5]">
                  {order.id}
                </span>
                <p className="mt-0.5 text-xs text-[#A5A19C]">
                  {order.dateLabel}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="border border-[#741E25] bg-[#481319]/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  {order.status}
                </span>
                <span className="text-base font-bold tabular-nums text-[#F0ECE5]">
                  {formatEgp(order.totalEgp)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {order.items.map((item) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={`${order.id}-${item.name}-${item.size}`}
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-11 border border-[#F0ECE5]/10 object-cover"
                  />
                ))}
                <span className="ml-2 text-xs text-[#A5A19C]">
                  {order.items.length}{" "}
                  {order.items.length === 1 ? "item" : "items"} ·{" "}
                  {order.shippingAddress}
                </span>
              </div>

              <Link
                href={`/account/orders/${encodeURIComponent(order.id)}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5] hover:text-[#A82C36]"
              >
                <span>Order Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}
