"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";

/**
 * Bidirectional handwritten red ink underline that draws when scrolled into view
 * and retracts smoothly when scrolled out — avoiding per-pixel SVG stroke repaint.
 */
export function ScrollHandwrittenUnderline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 360 22"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <m.path
          d="M4 14.5C78 5.2 184 3.5 356 12.8"
          stroke="#EF233C"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.05, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <m.path
          d="M28 19.5C120 13.5 235 12.8 332 17.6"
          stroke="#D90429"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.65"
          initial={{ pathLength: 0.05, opacity: 0.25 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}

/**
 * Animated red-pen hand-drawn circle highlight (ideal for "(ยัง)" in the title).
 */
export function HandwrittenCircle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block px-2 mx-0.5 ${className}`}>
      <span className="relative z-10 text-crimson-400 crimson-glow-text">
        {children}
      </span>
      <svg
        viewBox="0 0 120 68"
        fill="none"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
        aria-hidden="true"
      >
        <m.path
          d="M14 39C9 19 34 6 66 7C99 8 117 20 112 38C107 56 79 64 46 61C17 58 4 45 11 26C16 14 36 9 54 11"
          stroke="#EF233C"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

/**
 * Bidirectional scroll-driven 35mm filmstrip divider.
 * Drifts left when scrolling down and right when scrolling up on GPU transform layer.
 */
export function FilmStripDivider({
  label = "THE DIRECTOR CUT 2027 • KU MEDIA PRODUCTION • 35MM • 24 FPS •",
  reverse = false,
}: {
  label?: string;
  reverse?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reverse ? ["-14%", "8%"] : ["6%", "-16%"]
  );

  return (
    <div
      ref={ref}
      style={{ contain: "layout paint" }}
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#09090D] py-2 select-none"
      aria-hidden="true"
    >
      <div className="h-2 w-full film-sprockets-x-red opacity-70 mb-2" />
      <m.div
        style={{ x }}
        className="flex whitespace-nowrap items-center gap-8 font-mono text-[11px] sm:text-xs tracking-[0.28em] text-zinc-400 uppercase will-change-transform"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <span key={idx} className="flex items-center gap-8">
            <span>{label}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson-500" />
          </span>
        ))}
      </m.div>
      <div className="h-2 w-full film-sprockets-x-red opacity-70 mt-2" />
    </div>
  );
}
