"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";
import { useStore } from "@/components/layout/StoreProvider";
import { egyptGovernorates } from "@/data/egyptLocations";

export default function AccountAddressesPage() {
  const { savedAddresses, addSavedAddress, removeSavedAddress } = useStore();
  const [label, setLabel] = useState("");
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState(egyptGovernorates[0].nameEn);
  const [city, setCity] = useState(egyptGovernorates[0].cities[0]);
  const [street, setStreet] = useState("");

  const selectedGov =
    egyptGovernorates.find((g) => g.nameEn === governorate) ??
    egyptGovernorates[0];

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !street.trim()) return;
    addSavedAddress({
      label: label.trim(),
      recipient: recipient.trim() || "Preview Customer",
      phone: phone.trim() || "010 0000 0000",
      governorate,
      city,
      street: street.trim(),
    });
    setLabel("");
    setRecipient("");
    setPhone("");
    setStreet("");
  };

  return (
    <AccountShell title="ADDRESS BOOK.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {savedAddresses.map((addr) => (
          <div
            key={addr.id}
            className="flex flex-col justify-between border border-[#F0ECE5]/12 bg-[#121212] p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F0ECE5]">
                  <MapPin className="h-3.5 w-3.5 text-[#741E25]" />
                  {addr.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeSavedAddress(addr.id)}
                  aria-label="Delete address"
                  className="p-1 text-[#A5A19C] hover:text-[#F0ECE5]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#F0ECE5]">
                {addr.recipient}
              </p>
              <p className="mt-1 text-xs text-[#A5A19C]">{addr.street}</p>
              <p className="text-xs text-[#A5A19C]">
                {addr.city}, {addr.governorate}, Egypt
              </p>
              <p className="mt-1 text-xs text-[#A5A19C]">{addr.phone}</p>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="mt-8 space-y-4 border border-[#F0ECE5]/12 bg-[#121212] p-6"
      >
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5]">
          Add Egypt Address (Local Preview)
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Label (e.g. Home, Work)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          />
          <input
            type="text"
            placeholder="Recipient Name"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          />
          <input
            type="tel"
            placeholder="Mobile (010...)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <select
            value={governorate}
            onChange={(e) => {
              setGovernorate(e.target.value);
              const found = egyptGovernorates.find(
                (g) => g.nameEn === e.target.value
              );
              if (found) setCity(found.cities[0]);
            }}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          >
            {egyptGovernorates.map((g) => (
              <option key={g.nameEn} value={g.nameEn}>
                {g.nameEn}
              </option>
            ))}
          </select>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          >
            {selectedGov.cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Street & building details"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            className="h-11 border border-[#F0ECE5]/15 bg-[#090909] px-3 text-xs text-[#F0ECE5]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#741E25] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
        >
          <Plus className="h-4 w-4" />
          <span>Save Address</span>
        </button>
      </form>
    </AccountShell>
  );
}
