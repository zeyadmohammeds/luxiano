"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { fitCategories } from "@/data/categories";
import type { FitSlug } from "@/types/store";

/**
 * Tactile draggable Before/After silhouette comparator.
 * Lets shoppers drag directly across two real fits to inspect thigh volume & hem drape.
 */
export function FitCompareSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [leftSlug, setLeftSlug] = useState<FitSlug>("baggy");
  const [rightSlug, setRightSlug] = useState<FitSlug>("wide-leg");
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const leftFit = fitCategories.find((c) => c.slug === leftSlug) ?? fitCategories[0];
  const rightFit = fitCategories.find((c) => c.slug === rightSlug) ?? fitCategories[2];

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, pct)));
  };

  return (
    <section
      dir="ltr"
      aria-label="Interactive silhouette comparison slider"
      className="border border-[#F0ECE5]/12 bg-[#111111] p-5 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-4 border-b border-[#F0ECE5]/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="display-slant text-3xl text-[#F0ECE5] sm:text-4xl">
            DRAG TO COMPARE CUTS.
          </h2>
          <p className="mt-1.5 text-xs text-[#A5A19C]">
            Slide across the divider to compare leg volume, knee ease, and hem
            break side by side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-2 text-[#A5A19C]">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
              Left
            </span>
            <select
              value={leftSlug}
              onChange={(e) => setLeftSlug(e.target.value as FitSlug)}
              className="h-9 border border-[#F0ECE5]/15 bg-[#090909] px-2.5 text-xs font-semibold uppercase text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
            >
              {fitCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortTitle}
                </option>
              ))}
            </select>
          </label>

          <span className="text-[#A5A19C]">vs</span>

          <label className="flex items-center gap-2 text-[#A5A19C]">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
              Right
            </span>
            <select
              value={rightSlug}
              onChange={(e) => setRightSlug(e.target.value as FitSlug)}
              className="h-9 border border-[#F0ECE5]/15 bg-[#090909] px-2.5 text-xs font-semibold uppercase text-[#F0ECE5] focus:border-[#741E25] focus:outline-none"
            >
              {fitCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortTitle}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Draggable Split Stage */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative aspect-[16/10] max-h-[520px] w-full cursor-ew-resize select-none overflow-hidden border border-[#F0ECE5]/12 bg-[#171717] touch-none"
      >
        {/* Base Layer: Right Fit */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={rightFit.image}
          alt={rightFit.title}
          draggable={false}
          className="h-full w-full object-cover object-center"
        />

        {/* Clipped Layer: Left Fit */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leftFit.image}
            alt={leftFit.title}
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Corner Fit Labels */}
        <span className="pointer-events-none absolute left-4 top-4 border border-[#F0ECE5]/20 bg-[#090909]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
          {leftFit.title}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 border border-[#F0ECE5]/20 bg-[#090909]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0ECE5]">
          {rightFit.title}
        </span>

        {/* Draggable Blade Handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#F0ECE5]"
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#F0ECE5] bg-[#741E25] text-[#F0ECE5] shadow-2xl">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Keyboard Slider Fallback */}
      <div className="mt-4 flex items-center gap-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
          {leftFit.shortTitle}
        </span>
        <input
          type="range"
          min={8}
          max={92}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare fit silhouette position"
          className="flex-1 accent-[#741E25]"
        />
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5A19C]">
          {rightFit.shortTitle}
        </span>
      </div>
    </section>
  );
}
