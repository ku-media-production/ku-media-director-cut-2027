"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { FlaticonIcon } from "./FlaticonIcon";
import { withBasePath } from "@/lib/basePath";
import { EVENT_CONFIG } from "@/data/eventData";
import { CountdownTimer } from "./CountdownTimer";
import { HandwrittenCircle } from "./HandwritingMarks";

export function HeroSection({
  onOpenRegistration,
}: {
  onOpenRegistration: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Clean bidirectional scroll parallax
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  const handleRegisterClick = () => {
    if (EVENT_CONFIG.registrationUrl) {
      window.open(EVENT_CONFIG.registrationUrl, "_blank", "noopener,noreferrer");
    } else {
      onOpenRegistration();
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Sole Key Visual: Moody Red Cinema Projector Beam with Scroll Parallax */}
      <m.div
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={withBasePath("/images/hero-cinema.jpg")}
          alt="บรรยากาศแสงโปรเจกเตอร์สีแดงในโรงภาพยนตร์ The Director Cut 2027"
          fill
          priority
          quality={75}
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/68 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/65" />
        <div className="absolute inset-0 cinema-vignette" />
      </m.div>

      {/* Open A24 Poster Composition */}
      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-5xl px-5 sm:px-8 will-change-transform"
      >
        <div className="max-w-3xl">
          {/* Organizer Eyebrow */}
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.28em] text-zinc-400 uppercase"
          >
            {EVENT_CONFIG.organizerEn} PRESENTS
          </m.p>

          {/* Main Movie Poster Display Title */}
          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-white"
          >
            <span className="block">THE DIRECTOR</span>
            <span className="flex flex-wrap items-baseline gap-x-4">
              <span className="text-crimson-500 crimson-glow-text">CUT</span>
              <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.75)] sm:[-webkit-text-stroke:2px_rgba(255,255,255,0.82)]">
                {EVENT_CONFIG.year}
              </span>
            </span>
          </m.h1>

          {/* Handwritten Thai Tagline + Animated Red Circle & Brush Stroke */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 relative inline-block"
          >
            <p className="font-hand text-2xl sm:text-4xl md:text-[2.6rem] leading-snug text-white tracking-wide">
              เรื่องของหนังที่
              <HandwrittenCircle>(ยัง)</HandwrittenCircle>
              ไม่ได้เล่า
            </p>
            <svg
              viewBox="0 0 420 18"
              fill="none"
              className="mt-1 w-full max-w-[360px] h-auto overflow-visible"
              aria-hidden="true"
            >
              <m.path
                d="M3 12C95 3 230 2 416 11"
                stroke="#EF233C"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </m.div>

          {/* Minimal Date, Time & Venue Line */}
          <m.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-7 text-sm sm:text-base text-zinc-300 leading-relaxed"
          >
            <span className="text-white font-medium">
              {EVENT_CONFIG.dateRangeTh}
            </span>
            <span className="mx-2.5 text-crimson-500">•</span>
            <span>{EVENT_CONFIG.timeRange}</span>
            <span className="mx-2.5 text-crimson-500">•</span>
            <span>{EVENT_CONFIG.venueTh}</span>
          </m.p>

          {/* Frameless Countdown + Clean CTAs */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-8"
          >
            <CountdownTimer />

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#schedule"
                className="group inline-flex items-center gap-2 rounded-sm bg-crimson-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-crimson-500"
              >
                <span>ดูกำหนดการ</span>
                <FlaticonIcon
                  name="fi-rr-arrow-small-down"
                  className="text-base transition-transform group-hover:translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={handleRegisterClick}
                className="text-sm font-medium text-zinc-300 underline decoration-crimson-500/70 underline-offset-8 transition hover:text-white hover:decoration-crimson-400 cursor-pointer"
              >
                {EVENT_CONFIG.registrationStatusLabel}
              </button>
            </div>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
