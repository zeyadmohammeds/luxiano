"use client";

import { useState, type FormEvent } from "react";
import { Info, PackageSearch } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useStore } from "@/components/layout/StoreProvider";
import { formatEgp } from "@/lib/format";

export default function OrderTrackingPage() {
  const { demoOrders } = useStore();
  const [orderRef, setOrderRef] = useState("LUX-DEMO-1042");
  const [searchedRef, setSearchedRef] = useState<string | null>(null);

  const matched = searchedRef
    ? demoOrders.find(
        (o) => o.id.toLowerCase() === searchedRef.trim().toLowerCase()
      )
    : null;

  const handleTrack = (e: FormEvent) => {
    e.preventDefault();
    setSearchedRef(orderRef);
  };

  return (
    <StoreShell>
      <PageHeader
        eyebrow="FULFILLMENT STATUS"
        title="ORDER TRACKING."
        description="Preview the LUXIANO order lookup experience. Live courier tracking connects via the NestJS OrdersModule."
        badge="Preview Lookup"
        breadcrumbs={[{ label: "Order Tracking" }]}
      />

      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <form
          onSubmit={handleTrack}
          className="border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8"
        >
          <label
            htmlFor="order-ref"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#A5A19C]"
          >
            Order Reference Number (Try LUX-DEMO-1042)
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="order-ref"
              type="text"
              required
              value={orderRef}
              onChange={(e) => setOrderRef(e.target.value)}
              placeholder="LUX-DEMO-1042"
              className="h-12 flex-1 border border-[#F0ECE5]/15 bg-[#090909] px-4 font-mono text-sm uppercase text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
            >
              <PackageSearch className="h-4 w-4" />
              <span>Look Up</span>
            </button>
          </div>

          <p className="mt-4 flex items-start gap-2 text-[11px] text-[#A5A19C]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
            <span>
              Frontend demo lookup only — checks sample orders stored in your
              local session rather than a live courier feed.
            </span>
          </p>
        </form>

        {searchedRef && (
          <div className="mt-6 border border-[#F0ECE5]/12 bg-[#121212] p-6">
            {matched ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0ECE5]/10 pb-3">
                  <span className="font-mono text-sm font-bold text-[#F0ECE5]">
                    {matched.id}
                  </span>
                  <span className="bg-[#741E25] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                    {matched.status}
                  </span>
                </div>
                <p className="text-xs text-[#A5A19C]">
                  Destination: <span className="text-[#F0ECE5]">{matched.shippingAddress}</span>
                </p>
                <p className="text-xs text-[#A5A19C]">
                  Sample Total:{" "}
                  <span className="font-bold text-[#F0ECE5]">
                    {formatEgp(matched.totalEgp)}
                  </span>
                </p>
                <p className="text-xs text-[#A5A19C]">
                  Live courier milestones (Packed → Dispatched → Out for
                  Delivery) will populate automatically from the NestJS backend.
                </p>
              </div>
            ) : (
              <p className="text-sm text-[#A5A19C]">
                No local preview order matched{" "}
                <span className="font-mono text-[#F0ECE5]">{searchedRef}</span>.
                Try <code className="text-[#F0ECE5]">LUX-DEMO-1042</code> or
                complete a checkout preview first.
              </p>
            )}
          </div>
        )}
      </section>
    </StoreShell>
  );
}
