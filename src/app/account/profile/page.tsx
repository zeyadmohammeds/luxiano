"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { AccountShell } from "@/components/account/AccountShell";

export default function AccountProfilePage() {
  const [name, setName] = useState("Preview Member");
  const [email, setEmail] = useState("member@luxiano.preview");
  const [phone, setPhone] = useState("010 0000 0000");
  const [preferredFit, setPreferredFit] = useState("Baggy");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <AccountShell title="PROFILE.">
      <form
        onSubmit={handleSave}
        className="max-w-xl space-y-5 border border-[#F0ECE5]/12 bg-[#121212] p-6 sm:p-8"
      >
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5]"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
              Egyptian Mobile
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3.5 text-sm text-[#F0ECE5]"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
            Preferred Silhouette
          </label>
          <select
            value={preferredFit}
            onChange={(e) => setPreferredFit(e.target.value)}
            className="h-11 w-full border border-[#F0ECE5]/15 bg-[#090909] px-3 text-sm text-[#F0ECE5]"
          >
            <option value="Baggy">Baggy Fit</option>
            <option value="Straight">Straight Fit</option>
            <option value="Wide Leg">Wide Leg Fit</option>
          </select>
        </div>
        <button
          type="submit"
          className="min-h-[46px] bg-[#741E25] px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#F0ECE5] hover:bg-[#8B242D]"
        >
          Save Local Preview
        </button>
        {saved && (
          <p className="flex items-center gap-2 text-xs text-[#55B382]">
            <Check className="h-4 w-4" />
            Profile fields updated in preview state (not synced to server).
          </p>
        )}
      </form>
    </AccountShell>
  );
}
