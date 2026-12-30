"use client";

import { m } from "framer-motion";
import { RATIONALE_CONTENT } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

export function AboutSection() {
  return (
    <section
      id="about"
      className="cinema-section-defer relative py-28 sm:py-36 bg-[#060608] border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Heading + Handwritten Accent */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {RATIONALE_CONTENT.heading}
            </h2>
            <ScrollHandwrittenUnderline className="mt-1.5 w-48 sm:w-64" />
          </div>

          <p className="font-hand text-xl sm:text-2xl text-crimson-400">
            “{RATIONALE_CONTENT.handwrittenNote}”
          </p>
        </m.div>

        {/* Wide Breathable Editorial Rationale Statement */}
        <m.p
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 max-w-4xl text-lg sm:text-xl leading-[2] text-zinc-200 font-normal"
        >
          {RATIONALE_CONTENT.rationale}
        </m.p>

        {/* 3 Objectives — Frameless Hairline Editorial Columns */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
          {RATIONALE_CONTENT.objectives.map((obj, index) => (
            <m.article
              key={obj.reel}
              initial={{ opacity: 0.15, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-white/15 pt-6"
            >
              <span className="font-hand-en text-3xl font-bold leading-none text-crimson-500">
                0{index + 1}
              </span>
              <p className="mt-4 text-base leading-[1.85] text-zinc-300">
                {obj.text}
              </p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
