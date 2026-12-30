"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { Film, Sparkles, Target } from "lucide-react";
import { RATIONALE_CONTENT } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

const OBJECTIVE_ICONS = [Film, Sparkles, Target];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Bidirectional parallax on the 35mm film reel photo frame
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.03, 1.1]);
  const noteRotate = useTransform(scrollYProgress, [0, 1], [-3, 2]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="cinema-section-defer relative py-24 sm:py-32 bg-[#060608] overflow-hidden"
    >
      {/* Pure CSS radial-gradient ambient glow (zero GPU blur cost) */}
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full ambient-crimson-glow"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0.15, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.28em] text-crimson-500 uppercase">
            <span>{RATIONALE_CONTENT.sectionCode}</span>
            <span className="h-[1px] w-10 bg-crimson-500/60" />
            <span className="text-zinc-400">DIRECTOR&apos;S STATEMENT</span>
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {RATIONALE_CONTENT.heading}
          </h2>
          <ScrollHandwrittenUnderline className="mt-1 w-56 sm:w-72" />
        </m.div>

        {/* Rationale Editorial Grid: Visual Viewfinder + Statement */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: 35mm Reel Visual inside Cinema Viewfinder */}
          <m.div
            initial={{ opacity: 0.15, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/15 bg-obsidian-900 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <m.div
                style={{ y: imageY, scale: imageScale }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/reel-director.jpg"
                  alt="ม้วนฟิล์ม 35mm และแถบฟิล์มสีแดง-ดำ"
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </m.div>

              {/* Viewfinder Corner Brackets */}
              <div className="pointer-events-none absolute inset-3">
                <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-crimson-500/80" />
                <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-white/50" />
                <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-white/50" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-crimson-500/80" />
              </div>

              {/* Camera HUD Overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-4 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-300">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson-500" />
                  35MM // ARCHIVE
                </span>
                <span>KU MEDIA LAB</span>
              </div>
            </div>

            {/* Handwritten Director Margin Note */}
            <m.div
              style={{ rotate: noteRotate }}
              className="mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-sm border border-crimson-500/30 bg-crimson-950/60 px-4 py-2 will-change-transform"
            >
              <span className="font-hand text-lg sm:text-xl text-crimson-300">
                “{RATIONALE_CONTENT.handwrittenNote}”
              </span>
            </m.div>
          </m.div>

          {/* Right: Verbatim Rationale Copy */}
          <m.div
            initial={{ opacity: 0.15, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-sm border border-white/10 bg-[#0B0B10] p-6 sm:p-9">
              {/* Left Crimson Director Accent Bar */}
              <div className="absolute left-0 top-6 bottom-6 w-1 bg-gradient-to-b from-crimson-500 via-crimson-600 to-transparent rounded-r-full" />

              <p className="font-mono text-[11px] tracking-[0.26em] text-crimson-400 uppercase mb-4">
                SYNOPSIS // หลักการและเหตุผล
              </p>

              <p className="text-base sm:text-lg leading-[1.95] text-zinc-100 font-normal">
                {RATIONALE_CONTENT.rationale}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-hand-en text-2xl text-crimson-400">
                  — KU Media Production
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                  KASETSART UNIVERSITY • 2027
                </span>
              </div>
            </div>
          </m.div>
        </div>

        {/* Objectives (3 Cinema Reels) */}
        <div className="mt-16 sm:mt-20">
          <m.div
            initial={{ opacity: 0.15, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-baseline justify-between gap-4 mb-8"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.28em] text-crimson-400 uppercase">
                OBJECTIVES // 3 REELS OF PURPOSE
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                วัตถุประสงค์ของโครงการ
              </h3>
            </div>
            <p className="font-hand text-xl text-crimson-400">
              3 แกนหลักที่อยากส่งต่อให้ทุกคน
            </p>
          </m.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {RATIONALE_CONTENT.objectives.map((obj, index) => {
              const Icon = OBJECTIVE_ICONS[index] ?? Film;
              return (
                <m.article
                  key={obj.reel}
                  initial={{ opacity: 0.15, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col justify-between rounded-sm border border-white/12 bg-[#0B0B10] p-6 sm:p-7 transition duration-300 hover:border-crimson-500/70 hover:bg-[#11080B] overflow-hidden"
                >
                  {/* Top Crimson Accent Line */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-crimson-600/80 via-crimson-400 to-transparent opacity-60 transition group-hover:opacity-100" />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.22em] text-crimson-400">
                        {obj.reel}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] text-crimson-400 transition group-hover:border-crimson-500/50 group-hover:bg-crimson-600 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-zinc-100 font-normal">
                      {obj.text}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-zinc-400 uppercase">
                      {obj.tag}
                    </span>
                    <span className="font-display text-3xl font-bold text-white/15 group-hover:text-crimson-500/45 transition">
                      0{index + 1}
                    </span>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
