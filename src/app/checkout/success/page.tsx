import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { StoreShell } from "@/components/layout/StoreShell";

export const metadata: Metadata = {
  title: "Checkout Preview Complete",
  description: "Frontend checkout preview confirmation state.",
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref || "LUX-PREVIEW";

  return (
    <StoreShell>
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center border border-[#741E25] bg-[#481319]/40 text-[#F0ECE5]">
          <CheckCircle2 className="h-8 w-8" />
        </span>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-[#A82C36]">
          CHECKOUT FLOW PREVIEW COMPLETE
        </p>
        <h1 className="display-slant mt-2 text-5xl text-[#F0ECE5]">
          PREVIEW RECORDED.
        </h1>
        <p className="mt-3 font-mono text-xs text-[#A5A19C]">
          Local Preview Reference: <span className="text-[#F0ECE5]">{reference}</span>
        </p>

        <div className="mt-7 flex items-start gap-3 border border-[#F0ECE5]/12 bg-[#121212] p-5 text-left text-xs leading-relaxed text-[#A5A19C]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#741E25]" />
          <span>
            <strong className="text-[#F0ECE5]">Important:</strong> No real order
            was placed and no payment was charged. This screen demonstrates the
            LUXIANO confirmation experience using local browser state ahead of
            connecting the NestJS order &amp; payment services.
          </span>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/account/orders"
            className="inline-flex min-h-[48px] items-center gap-2 bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
          >
            <span>View Local Preview Orders</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/shop"
            className="inline-flex min-h-[48px] items-center border border-[#F0ECE5]/20 px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:border-[#F0ECE5]"
          >
            Back to Shop
          </Link>
        </div>
      </section>
    </StoreShell>
  );
}
