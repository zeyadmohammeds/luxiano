"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";

export default function AccountOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { demoOrders } = useStore();
  const order = demoOrders.find((o) => o.id === decodeURIComponent(id));

  return (
    <AccountShell title={`ORDER ${decodeURIComponent(id)}`}>
      <Link
        href="/account/orders"
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A5A19C] hover:text-[#F0ECE5]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Orders</span>
      </Link>

      {!order ? (
        <div className="border border-[#F0ECE5]/12 bg-[#121212] p-8 text-center">
          <p className="text-sm text-[#A5A19C]">
            No local preview order found with reference{" "}
            <span className="font-mono text-[#F0ECE5]">
              {decodeURIComponent(id)}
            </span>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-6 border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 border-b border-[#F0ECE5]/10 pb-6 text-xs sm:grid-cols-3">
            <div>
              <p className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                Status
              </p>
              <p className="mt-1 font-semibold text-[#F0ECE5]">{order.status}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                Shipping Destination
              </p>
              <p className="mt-1 text-[#F0ECE5]">{order.shippingAddress}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                Payment
              </p>
              <p className="mt-1 text-[#F0ECE5]">{order.paymentLabel}</p>
            </div>
          </div>

          <ul className="divide-y divide-[#F0ECE5]/10">
            {order.items.map((item) => (
              <li
                key={`${item.name}-${item.size}`}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-16 object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#F0ECE5]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A5A19C]">
                      {item.variant} · Size {item.size} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold tabular-nums text-[#F0ECE5]">
                  {formatEgp(item.priceEgp * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between border-t border-[#F0ECE5]/10 pt-5 text-base font-bold text-[#F0ECE5]">
            <span>Sample Total</span>
            <span className="tabular-nums">{formatEgp(order.totalEgp)}</span>
          </div>
        </div>
      )}
    </AccountShell>
  );
}
