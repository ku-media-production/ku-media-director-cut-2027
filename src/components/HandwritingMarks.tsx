"use client";

import { m } from "framer-motion";

/**
 * Bidirectional handwritten red ink underline that draws when scrolled into view
 * and retracts smoothly when scrolled away.
 */
export function ScrollHandwrittenUnderline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 320 16"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <m.path
          d="M3 11.5C74 4.2 178 3.2 317 10.5"
          stroke="#EF233C"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0.04, opacity: 0.25 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}

/**
 * Animated red-pen hand-drawn circle highlight around "(ยัง)".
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
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}
