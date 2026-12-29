"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CreditCard,
  Info,
  Lock,
  Truck,
} from "lucide-react";
import { useStore } from "@/components/layout/StoreProvider";
import {
  egyptGovernorates,
  isValidEgyptianPhone,
} from "@/data/egyptLocations";
import { formatEgp } from "@/lib/format";
import { cn } from "@/lib/utils";

type StepId = 1 | 2 | 3 | 4;

export function CheckoutClient() {
  const router = useRouter();
  const {
    cartItems,
    cartSubtotal,
    discountPercent,
    discountCode,
    recordDemoOrder,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<StepId>(1);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState(egyptGovernorates[0].nameEn);
  const [city, setCity] = useState(egyptGovernorates[0].cities[0]);
  const [street, setStreet] = useState("");
  const [building, setBuilding] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online_pending">(
    "cod"
  );
  const [error, setError] = useState<string | null>(null);

  const selectedGovObj =
    egyptGovernorates.find((g) => g.nameEn === governorate) ??
    egyptGovernorates[0];

  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:px-10">
        <h2 className="display-slant text-4xl text-[#F0ECE5]">
          NO ITEMS TO CHECK OUT
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#A5A19C]">
          Add at least one demo silhouette to your bag to preview the Egypt
          multi-step checkout flow.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
        >
          <span>Shop Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const validateAndAdvance = (nextStep: StepId) => {
    setError(null);
    if (step === 1) {
      if (!firstName.trim() || !lastName.trim()) {
        setError("Enter both first and last name.");
        return;
      }
      if (!email.includes("@")) {
        setError("Enter a valid email address.");
        return;
      }
      if (!isValidEgyptianPhone(phone)) {
        setError(
          "Enter a valid Egyptian mobile number (e.g. 01012345678 or +201012345678)."
        );
        return;
      }
    }
    if (step === 2) {
      if (!street.trim()) {
        setError("Enter your street address in Egypt.");
        return;
      }
    }
    setStep(nextStep);
  };

  const handleSimulatePreview = (e: FormEvent) => {
    e.preventDefault();
    const previewId = `LUX-PREVIEW-${Math.floor(1000 + Math.random() * 9000)}`;
    recordDemoOrder({
      id: previewId,
      dateLabel: "Demo Preview Session (Not a Live Order)",
      status: "Preview Sample",
      totalEgp: finalTotal,
      shippingAddress: `${street}, ${city}, ${governorate}, Egypt`,
      paymentLabel:
        paymentMethod === "cod"
          ? "Cash on Delivery (Preview)"
          : "Online Card (Gateway Not Connected)",
      items: cartItems.map((i) => ({
        name: i.name,
        variant: i.colorName,
        size: i.size,
        quantity: i.quantity,
        priceEgp: i.priceEgp,
        image: i.image,
      })),
    });
    clearCart();
    router.push(`/checkout/success?ref=${encodeURIComponent(previewId)}`);
  };

  const steps: Array<{ id: StepId; label: string }> = [
    { id: 1, label: "1. Customer" },
    { id: 2, label: "2. Egypt Address" },
    { id: 3, label: "3. Delivery & Payment" },
    { id: 4, label: "4. Review" },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Honest Demo Notice Banner */}
      <div className="mb-8 flex items-start gap-3 border border-[#B57B2A]/60 bg-[#B57B2A]/10 p-4 text-xs leading-relaxed text-[#F0ECE5]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A955]" />
        <div>
          <p className="font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
            Checkout UX Preview — No Real Order or Payment Is Processed
          </p>
          <p className="mt-1 text-[#A5A19C]">
            This interactive flow demonstrates LUXIANO&apos;s Egypt checkout
            validation and structure. Real order creation and payment gateway
            processing activate only after connecting the NestJS backend and
            verified payment credentials.
          </p>
        </div>
      </div>

      {/* Stepper */}
      <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => s.id < step && setStep(s.id)}
            className={cn(
              "flex items-center justify-between border px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.14em]",
              step === s.id
                ? "border-[#741E25] bg-[#741E25] text-[#F0ECE5]"
                : s.id < step
                  ? "border-[#2F6F4E]/60 bg-[#121212] text-[#55B382]"
                  : "border-[#F0ECE5]/10 bg-[#101010] text-[#A5A19C]"
            )}
          >
            <span>{s.label}</span>
            {s.id < step && <Check className="h-3.5 w-3.5" />}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSimulatePreview}
          className="border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8 lg:col-span-8"
        >
          {error && (
            <div className="mb-6 border border-[#C43B3B] bg-[#C43B3B]/10 px-4 py-3 text-xs font-medium text-[#F0ECE5]">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="display-headline text-3xl text-[#F0ECE5]">
                CUSTOMER INFORMATION
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ahmed"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Hassan"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Egyptian Mobile (+20) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010 1234 5678"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => validateAndAdvance(2)}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
                >
                  <span>Continue to Delivery Address</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="display-headline text-3xl text-[#F0ECE5]">
                EGYPT DELIVERY ADDRESS
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Governorate *
                  </label>
                  <select
                    value={governorate}
                    onChange={(e) => {
                      const nextGov = e.target.value;
                      setGovernorate(nextGov);
                      const found = egyptGovernorates.find(
                        (g) => g.nameEn === nextGov
                      );
                      if (found) setCity(found.cities[0]);
                    }}
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  >
                    {egyptGovernorates.map((g) => (
                      <option key={g.nameEn} value={g.nameEn}>
                        {g.nameEn} ({g.nameAr})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    City / District *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  >
                    {selectedGovObj.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Street name, compound, or landmark"
                  className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Building / Floor / Apt
                  </label>
                  <input
                    type="text"
                    value={building}
                    onChange={(e) => setBuilding(e.target.value)}
                    placeholder="Bldg 14, Floor 3"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Courier Notes
                  </label>
                  <input
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Call upon arrival"
                    className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[48px] border border-[#F0ECE5]/20 px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => validateAndAdvance(3)}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
                >
                  <span>Shipping &amp; Payment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="display-headline text-3xl text-[#F0ECE5]">
                  SHIPPING METHOD
                </h2>
                <div className="mt-4 space-y-3">
                  {[
                    {
                      id: "standard" as const,
                      title: "Standard Egypt Courier (Configurable)",
                      note: "Final transit window and fee configured via NestJS shipping rules.",
                    },
                    {
                      id: "express" as const,
                      title: "Priority Cairo / Giza Dispatch (Configurable)",
                      note: "Availability and fee determined by business launch configuration.",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 border p-4",
                        shippingMethod === opt.id
                          ? "border-[#741E25] bg-[#481319]/20"
                          : "border-[#F0ECE5]/12 bg-[#0E0E0E]"
                      )}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        checked={shippingMethod === opt.id}
                        onChange={() => setShippingMethod(opt.id)}
                        className="mt-1 accent-[#741E25]"
                      />
                      <div>
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                          <Truck className="h-3.5 w-3.5 text-[#A82C36]" />
                          {opt.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A5A19C]">{opt.note}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#F0ECE5]/10 pt-6">
                <h2 className="display-headline text-3xl text-[#F0ECE5]">
                  PAYMENT METHOD
                </h2>
                <div className="mt-4 space-y-3">
                  <label
                    className={cn(
                      "flex cursor-pointer items-start gap-3 border p-4",
                      paymentMethod === "cod"
                        ? "border-[#741E25] bg-[#481319]/20"
                        : "border-[#F0ECE5]/12 bg-[#0E0E0E]"
                    )}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 accent-[#741E25]"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                        Cash on Delivery (Egypt) — Preview Option
                      </p>
                      <p className="mt-1 text-xs text-[#A5A19C]">
                        Enabled according to LUXIANO business launch settings.
                      </p>
                    </div>
                  </label>

                  <div className="flex items-start gap-3 border border-[#F0ECE5]/10 bg-[#0D0D0D] p-4 opacity-70">
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#A5A19C]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0ECE5]">
                        Online Card / Mobile Wallet (Pending Provider Integration)
                      </p>
                      <p className="mt-1 text-xs text-[#A5A19C]">
                        Disabled in frontend preview. Activates once verified
                        Egyptian payment gateway credentials (e.g. Paymob) are
                        connected on the NestJS backend.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[48px] border border-[#F0ECE5]/20 px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
                >
                  <span>Review Order Preview</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="display-headline text-3xl text-[#F0ECE5]">
                REVIEW PREVIEW SUBMISSION
              </h2>

              <div className="grid grid-cols-1 gap-4 border border-[#F0ECE5]/10 bg-[#0D0D0D] p-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Customer
                  </p>
                  <p className="mt-1.5 text-[#F0ECE5]">
                    {firstName} {lastName}
                  </p>
                  <p className="text-[#A5A19C]">{email}</p>
                  <p className="text-[#A5A19C]">{phone}</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
                    Delivery Destination
                  </p>
                  <p className="mt-1.5 text-[#F0ECE5]">
                    {street} {building && `(${building})`}
                  </p>
                  <p className="text-[#A5A19C]">
                    {city}, {governorate}, Egypt
                  </p>
                  <p className="mt-1 text-[#A82C36]">
                    Cash on Delivery (Preview Option)
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="min-h-[48px] border border-[#F0ECE5]/20 px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex flex-1 min-h-[52px] items-center justify-center gap-2.5 bg-[#741E25] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F0ECE5] hover:bg-[#8B242D]"
                >
                  <Lock className="h-4 w-4" />
                  <span>Simulate Order Preview (No Charge)</span>
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Right Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 border border-[#F0ECE5]/12 bg-[#121212] p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
              Bag Summary ({cartItems.reduce((s, i) => s + i.quantity, 0)})
            </h3>
            <ul className="mt-4 divide-y divide-[#F0ECE5]/8">
              {cartItems.map((item) => (
                <li key={item.key} className="flex gap-3 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-12 object-cover"
                  />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="truncate font-semibold text-[#F0ECE5]">
                      {item.name}
                    </p>
                    <p className="text-[#A5A19C]">
                      {item.colorName} · Size {item.size} × {item.quantity}
                    </p>
                    <p className="mt-1 font-bold tabular-nums text-[#F0ECE5]">
                      {formatEgp(item.priceEgp * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#F0ECE5]/10 pt-4 text-xs">
              <div className="flex justify-between text-[#A5A19C]">
                <span>Sample Subtotal</span>
                <span className="tabular-nums text-[#F0ECE5]">
                  {formatEgp(cartSubtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#55B382]">
                  <span>Discount ({discountCode})</span>
                  <span className="tabular-nums">
                    -{formatEgp(discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#F0ECE5]/10 pt-3 text-sm font-bold text-[#F0ECE5]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatEgp(finalTotal)}</span>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-[11px] text-[#A5A19C]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#741E25]" />
              <span>Preview flow only — zero payment credentials are collected.</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
