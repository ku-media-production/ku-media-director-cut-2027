"use client";

import { m } from "framer-motion";
import { FlaticonIcon } from "./FlaticonIcon";

const BRAND_ICON_MAP: Record<string, string> = {
  Facebook: "fi-brands-facebook",
  Instagram: "fi-brands-instagram",
  TikTok: "fi-brands-tik-tok",
};
import { EVENT_CONFIG, SOCIAL_LINKS } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

export function ContactFooter({
  onOpenRegistration,
}: {
  onOpenRegistration: () => void;
}) {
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
      className="cinema-section-defer relative pt-28 pb-14 bg-[#060608] border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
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
              ติดต่อเรา
            </h2>
            <ScrollHandwrittenUnderline className="mt-1.5 w-36 sm:w-44" />
          </div>

          <p className="font-hand text-xl sm:text-2xl text-crimson-400">
            เจอกันที่หอประชุมใหญ่ มก. นะ!
          </p>
        </m.div>

        {/* Minimal Open Editorial Social Links */}
        <div className="mt-12 border-t border-white/10 divide-y divide-white/10">
          {SOCIAL_LINKS.map((social) => (
            <m.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0.2, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-center justify-between gap-4 py-6 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8">
                <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-zinc-500 uppercase w-32 shrink-0">
                  <FlaticonIcon
                    name={BRAND_ICON_MAP[social.platform] ?? "fi-rr-arrow-up-right"}
                    className="text-sm text-crimson-500/85 group-hover:text-crimson-400 transition-colors"
                  />
                  <span>{social.platform}</span>
                </span>
                <span className="text-xl sm:text-3xl font-semibold text-white group-hover:text-crimson-400 transition-colors">
                  {social.handle}
                </span>
              </div>

              <FlaticonIcon
                name="fi-rr-arrow-up-right"
                className="text-base text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson-400 shrink-0"
              />
            </m.a>
          ))}
        </div>

        {/* Compact Venue & Actions Row */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-zinc-400">
          <div>
            <p className="text-zinc-200 font-medium">{EVENT_CONFIG.venueTh}</p>
            <p className="mt-0.5 text-xs text-zinc-500">
              {EVENT_CONFIG.dateRangeTh} ({EVENT_CONFIG.timeRange}) •{" "}
              {EVENT_CONFIG.organizerTh}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={EVENT_CONFIG.venueMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition"
            >
              <span>Google Maps</span>
              <FlaticonIcon
                name="fi-rr-arrow-up-right"
                className="text-xs text-crimson-500"
              />
            </a>
            <button
              type="button"
              onClick={handleRegisterClick}
              className="text-crimson-400 hover:text-crimson-300 font-medium transition cursor-pointer"
            >
              {EVENT_CONFIG.registrationStatusLabel}
            </button>
          </div>
        </div>

        {/* Minimal Footer End Credits */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span className="font-mono tracking-[0.18em] uppercase">
            © 2027 {EVENT_CONFIG.organizerEn} • THE DIRECTOR CUT
          </span>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition"
          >
            <span>กลับด้านบน</span>
            <FlaticonIcon
              name="fi-rr-arrow-small-up"
              className="text-sm text-crimson-500"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
