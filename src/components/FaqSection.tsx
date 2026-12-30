"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="cinema-section-defer relative py-24 sm:py-32 bg-[#060608] overflow-hidden"
    >
      {/* Pure CSS radial-gradient ambient glow (zero GPU blur cost) */}
      <div
        className="pointer-events-none absolute -left-36 bottom-4 h-[440px] w-[440px] rounded-full ambient-crimson-glow-soft"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {/* Section Heading */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.28em] text-crimson-500 uppercase">
              <span>SCENE 04</span>
              <span className="h-[1px] w-10 bg-crimson-500/60" />
              <span className="text-zinc-400">AUDIENCE NOTES</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              คำถามที่พบบ่อย (FAQ)
            </h2>
            <ScrollHandwrittenUnderline className="mt-1 w-44 sm:w-56" />
          </div>

          <p className="font-hand text-xl text-crimson-400">
            5 เรื่องควรรู้ก่อนเข้าโรง!
          </p>
        </m.div>

        {/* 5 Accordion Questions (smooth CSS Grid 0fr -> 1fr expand without JS layout thrashing) */}
        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <m.div
                key={item.id}
                initial={{ opacity: 0.18, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-sm border transition-colors duration-300 ${
                  isOpen
                    ? "border-crimson-500/60 bg-[#11080C] shadow-[0_10px_40px_rgba(217,4,41,0.12)]"
                    : "border-white/10 bg-[#0B0B10] hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-hand-en text-2xl sm:text-3xl font-bold leading-none text-crimson-500 shrink-0 pt-0.5">
                      Q{item.number}
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase mb-1">
                        {item.tag}
                      </span>
                      <span className="block text-base sm:text-lg font-semibold text-white leading-snug">
                        {item.question}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 border-crimson-500 bg-crimson-600 text-white"
                        : "border-white/15 bg-white/[0.04] text-zinc-300"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/10 px-5 pb-6 pt-4 sm:px-6 sm:pl-[4.75rem]">
                      <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
