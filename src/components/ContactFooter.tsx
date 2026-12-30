"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Clapperboard,
  MapPin,
  Ticket,
} from "lucide-react";
import { EVENT_CONFIG, SOCIAL_LINKS } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

function SocialIcon({ platform }: { platform: "Facebook" | "Instagram" | "TikTok" }) {
  if (platform === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
      </svg>
    );
  }
  if (platform === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

export function ContactFooter({
  onOpenRegistration,
}: {
  onOpenRegistration: () => void;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const handleRegisterClick = () => {
    if (EVENT_CONFIG.registrationUrl) {
      window.open(EVENT_CONFIG.registrationUrl, "_blank", "noopener,noreferrer");
    } else {
      onOpenRegistration();
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="cinema-section-defer relative pt-24 pb-12 bg-[#08080C] border-t border-white/10 overflow-hidden"
    >
      {/* Parallax Giant Background Watermark */}
      <m.div
        style={{ x: watermarkX }}
        className="pointer-events-none select-none absolute inset-x-0 top-12 flex justify-center overflow-hidden opacity-[0.035] will-change-transform"
        aria-hidden="true"
      >
        <span className="font-display text-[18vw] font-bold uppercase leading-none whitespace-nowrap text-white">
          DIRECTOR CUT 2027
        </span>
      </m.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.28em] text-crimson-500 uppercase">
              <span>SCENE 05</span>
              <span className="h-[1px] w-10 bg-crimson-500/60" />
              <span className="text-zinc-400">CONTACT &amp; END CREDITS</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              ติดต่อเรา &amp; ติดตามข่าวสาร
            </h2>
            <ScrollHandwrittenUnderline className="mt-1 w-52 sm:w-64" />
          </div>

          <p className="font-hand text-xl sm:text-2xl text-crimson-400">
            เจอกันที่หอประชุมใหญ่ มก. นะ!
          </p>
        </m.div>

        {/* 3 Official Social Channel Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SOCIAL_LINKS.map((social, idx) => (
            <m.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0.18, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between rounded-sm border border-white/12 bg-[#0E0E14] p-6 sm:p-7 transition duration-300 hover:-translate-y-1 hover:border-crimson-500 hover:bg-[#14080D] hover:shadow-[0_18px_50px_rgba(217,4,41,0.18)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-crimson-500/40 bg-crimson-600/15 text-crimson-400 transition group-hover:bg-crimson-600 group-hover:text-white">
                  <SocialIcon platform={social.platform} />
                </span>
                <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson-400" />
              </div>

              <div className="mt-6">
                <span className="font-mono text-[10px] tracking-[0.25em] text-crimson-400 uppercase">
                  {social.platform}
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white group-hover:text-crimson-300 transition">
                  {social.handle}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {social.description}
                </p>
              </div>
            </m.a>
          ))}
        </div>

        {/* Cinema Ticket Banner: Venue & Quick Action */}
        <m.div
          initial={{ opacity: 0.18, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-sm border border-dashed border-crimson-500/45 bg-gradient-to-r from-crimson-950/55 via-[#12080C] to-[#0D0D13] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] tracking-[0.26em] text-crimson-400 uppercase">
              SCREENING LOCATION // 24–25 FEB 2027 • 16.00 – 21.00 น.
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-crimson-500 shrink-0" />
              <span>{EVENT_CONFIG.venueTh}</span>
            </h3>
            <p className="text-sm text-zinc-300">
              {EVENT_CONFIG.organizerTh} ({EVENT_CONFIG.organizerEn})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={EVENT_CONFIG.venueMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/10"
            >
              <span>เปิดแผนที่ Google Maps</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleRegisterClick}
              className="inline-flex items-center gap-2 rounded-sm bg-crimson-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-crimson-500 cursor-pointer"
            >
              <Ticket className="h-4 w-4" />
              <span>{EVENT_CONFIG.registrationStatusLabel}</span>
            </button>
          </div>
        </m.div>

        {/* End Credits Footer Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2.5">
            <Clapperboard className="h-4 w-4 text-crimson-500" />
            <span className="font-mono tracking-[0.18em] uppercase">
              © 2027 {EVENT_CONFIG.organizerEn} • THE DIRECTOR CUT
            </span>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-zinc-300 hover:text-crimson-400 transition uppercase"
          >
            <span>REWIND TO SCENE 01</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
