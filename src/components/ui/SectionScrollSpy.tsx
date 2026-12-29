"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "top", label: "Hero" },
  { id: "shop-by-fit", label: "Fits" },
  { id: "new-arrivals", label: "Arrivals" },
  { id: "fit-architecture", label: "Cut Study" },
  { id: "our-story", label: "Story" },
  { id: "social-gallery", label: "Social" },
];

/**
 * Fixed vertical section-spy rail on wide desktop screens (xl+).
 */
export function SectionScrollSpy() {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Homepage sections"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-2 py-0.5"
          >
            <span
              className={cn(
                "text-[9px] font-bold uppercase tracking-[0.2em] transition-all",
                active
                  ? "opacity-100 text-[#F0ECE5]"
                  : "opacity-0 text-[#A5A19C] group-hover:opacity-100"
              )}
            >
              {sec.label}
            </span>
            <span
              className={cn(
                "block transition-all duration-300",
                active
                  ? "h-5 w-[3px] bg-[#741E25]"
                  : "h-2.5 w-[2px] bg-[#F0ECE5]/25 group-hover:bg-[#F0ECE5]/70"
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
