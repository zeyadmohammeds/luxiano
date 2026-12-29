"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const STATEMENT_TOKENS = [
  "OWN THE FIT",
  "LUXIANO",
  "OWN THE LUXURY",
  "PREMIUM STYLE · UNFILTERED ATTITUDE",
  "BAGGY · STRAIGHT · WIDE LEG",
  "NOT JUST WHAT YOU WEAR",
];

/**
 * Scroll-velocity reactive kinetic editorial strip.
 * Glides steadily and accelerates smoothly with user scroll momentum.
 */
export function KineticMarquee() {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.2], {
    clamp: false,
  });
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    let moveBy = directionFactor.current * -1.8 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * -vf * 1.4 * (delta / 1000);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[#F0ECE5]/10 bg-[#120709] py-3 select-none"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x }}
        className="flex w-max items-center whitespace-nowrap"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {STATEMENT_TOKENS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 pr-6 text-[11px] font-bold uppercase tracking-[0.26em] text-[#F0ECE5]/85"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#741E25]" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
