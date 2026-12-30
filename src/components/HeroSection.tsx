"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Calendar,
  ChevronDown,
  MapPin,
  Ticket,
} from "lucide-react";
import { EVENT_CONFIG, PARTNER_BADGES } from "@/data/eventData";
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

  // Bidirectional scroll-scrubbed GPU parallax transforms
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.14]);
  const creditX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      {/* Background Dark Cinema Projector Key Visual with Scroll Parallax */}
      <m.div
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-cinema.jpg"
          alt="บรรยากาศแสงโปรเจกเตอร์สีแดงในโรงภาพยนตร์ The Director Cut 2027"
          fill
          priority
          quality={75}
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        {/* Layered dramatic cinema scrims for maximum crimson/white contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/72 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/70" />
        <div className="absolute inset-0 cinema-vignette" />
      </m.div>

      {/* Main Hero Poster Content */}
      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 my-auto py-8 sm:py-12 will-change-transform"
      >
        <div className="max-w-4xl">
          {/* Top Director Slate Metadata */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-3 rounded-sm border border-white/15 bg-black/75 px-3.5 py-1.5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.22em] text-crimson-400 uppercase">
              <span className="h-2 w-2 rounded-full bg-crimson-500 animate-pulse" />
              REC • SCENE 01
            </span>
            <span className="h-3 w-[1px] bg-white/20" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-200 uppercase">
              {EVENT_CONFIG.organizerEn} PRESENTS
            </span>
          </m.div>

          {/* Main Movie Poster Display Title */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <p className="font-hand-en text-xl sm:text-2xl text-crimson-400 -rotate-1 mb-1">
              An Unfiltered Cinema &amp; Media Showcase
            </p>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-white">
              <span className="block">THE DIRECTOR</span>
              <span className="flex flex-wrap items-baseline gap-x-4">
                <span className="text-crimson-500 crimson-glow-text">CUT</span>
                <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.75)] sm:[-webkit-text-stroke:2px_rgba(255,255,255,0.8)]">
                  {EVENT_CONFIG.year}
                </span>
              </span>
            </h1>
          </m.div>

          {/* Handwritten Thai Tagline with Animated Red Circle & Brush Underline */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 relative inline-block"
          >
            <p className="font-hand text-2xl sm:text-4xl md:text-[2.65rem] leading-snug text-white tracking-wide">
              เรื่องของหนังที่
              <HandwrittenCircle>(ยัง)</HandwrittenCircle>
              ไม่ได้เล่า
            </p>
            <svg
              viewBox="0 0 420 18"
              fill="none"
              className="mt-1 w-full max-w-[380px] h-auto overflow-visible"
              aria-hidden="true"
            >
              <m.path
                d="M3 12C95 3 230 2 416 11"
                stroke="#EF233C"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </m.div>

          {/* Date, Time & Venue Strip */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm sm:text-base text-zinc-200"
          >
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-crimson-500 shrink-0" />
              <span className="font-medium text-white">
                {EVENT_CONFIG.dateRangeTh}
              </span>
              <span className="text-zinc-400">({EVENT_CONFIG.timeRange})</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-crimson-500 shrink-0" />
              <span>{EVENT_CONFIG.venueTh}</span>
            </div>
          </m.div>

          {/* Live Countdown + Action Buttons */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-8 flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-8"
          >
            <CountdownTimer />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#schedule"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-crimson-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_rgba(217,4,41,0.45)] transition hover:bg-crimson-500"
              >
                <span>ดูกำหนดการ</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={handleRegisterClick}
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/75 px-6 py-3.5 text-sm sm:text-base font-medium text-white transition hover:border-crimson-500 hover:bg-crimson-950/75 cursor-pointer"
              >
                <Ticket className="h-4 w-4 text-crimson-400" />
                <span>{EVENT_CONFIG.registrationStatusLabel}</span>
              </button>
            </div>
          </m.div>
        </div>
      </m.div>

      {/* Bottom Movie Billing Credits / Partner Slots + Scroll Prompt */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-4">
        <div className="border-t border-white/12 pt-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className="font-mono text-[10px] tracking-[0.28em] text-zinc-400 uppercase">
              FEATURING VOICES &amp; COLLABORATORS // BILLING BLOCK
            </span>
            <a
              href="#about"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] text-crimson-400 hover:text-white transition uppercase"
            >
              <span>SCROLL TO PLAY</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>

          <div className="overflow-hidden">
            <m.div
              style={{ x: creditX }}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 will-change-transform"
            >
              {PARTNER_BADGES.map((partner) => (
                <div
                  key={partner.name}
                  className="shrink-0 rounded-sm border border-white/10 bg-[#0B0B10]/85 px-3 py-1.5 transition hover:border-crimson-500/50"
                >
                  <span className="block font-mono text-[8px] tracking-[0.22em] text-crimson-400/90 uppercase">
                    {partner.role}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-zinc-100 whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
