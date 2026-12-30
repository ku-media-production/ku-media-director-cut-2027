"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { FlaticonIcon } from "./FlaticonIcon";
import { FAQ_ITEMS } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="cinema-section-defer relative py-28 sm:py-36 bg-[#060608] border-t border-white/10"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Heading */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              คำถามที่พบบ่อย
            </h2>
            <ScrollHandwrittenUnderline className="mt-1.5 w-40 sm:w-52" />
          </div>

          <p className="font-hand text-xl text-crimson-400">FAQ — 5 คำถาม</p>
        </m.div>

        {/* Minimal Hairline Accordion List */}
        <div className="mt-12 border-t border-white/10 divide-y divide-white/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <m.div
                key={item.id}
                initial={{ opacity: 0.2, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-hand-en text-2xl font-bold text-crimson-500 shrink-0">
                      {item.number}
                    </span>
                    <span className="text-base sm:text-lg font-medium text-zinc-100 group-hover:text-white transition-colors leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <FlaticonIcon
                    name="fi-rr-plus"
                    className={`text-sm shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 text-crimson-500"
                        : "text-zinc-500 group-hover:text-white"
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-9 sm:pl-12 pr-6 text-sm sm:text-base leading-[1.85] text-zinc-400">
                      {item.answer}
                    </p>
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
