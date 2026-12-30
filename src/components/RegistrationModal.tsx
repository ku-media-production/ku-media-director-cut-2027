"use client";

import { useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { FlaticonIcon } from "./FlaticonIcon";
import { EVENT_CONFIG, SOCIAL_LINKS } from "@/data/eventData";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({
  isOpen,
  onClose,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/88 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-modal-title"
        >
          <m.div
            style={{ backgroundColor: "#0B0B10" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-md border border-crimson-500/50 bg-obsidian-900 shadow-[0_0_90px_rgba(217,4,41,0.3)]"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Cinema Ticket Strip */}
            <div
              style={{ backgroundColor: "#24050B" }}
              className="flex items-center justify-between border-b border-dashed border-white/20 px-6 py-4"
            >
              <div className="flex items-center gap-2.5">
                <FlaticonIcon name="fi-rr-ticket" className="text-sm text-crimson-400" />
                <span className="font-mono text-xs tracking-[0.25em] text-crimson-300 uppercase">
                  ADMIT ONE // FREE ENTRY
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="ปิดหน้าต่าง"
              >
                <FlaticonIcon name="fi-rr-cross-small" className="text-xl" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <p className="font-hand text-xl text-crimson-400">
                  เตรียมตัวให้พร้อมก่อนเปิดรอบฉาย!
                </p>
                <h3
                  id="reg-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase"
                >
                  {EVENT_CONFIG.titleEn} {EVENT_CONFIG.year}
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  {EVENT_CONFIG.titleTh} • โดย {EVENT_CONFIG.organizerEn}
                </p>
              </div>

              <div className="space-y-2.5 rounded-sm border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-200">
                <div className="flex items-center gap-3">
                  <FlaticonIcon name="fi-rr-calendar" className="text-sm shrink-0 text-crimson-400" />
                  <span>{EVENT_CONFIG.dateRangeTh}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FlaticonIcon name="fi-rr-clock" className="text-sm shrink-0 text-crimson-400" />
                  <span>
                    {EVENT_CONFIG.timeRange} (เปิดลงทะเบียนหน้างาน 16.00 น.)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <FlaticonIcon name="fi-rr-marker" className="text-sm shrink-0 text-crimson-400" />
                  <span>{EVENT_CONFIG.venueTh}</span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">
                {EVENT_CONFIG.registrationNote}
              </p>

              <div className="pt-1 space-y-2.5">
                <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                  ติดตามประกาศลิงก์ลงทะเบียนได้ที่
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-sm border border-white/12 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white transition hover:border-crimson-500 hover:bg-crimson-600/20"
                    >
                      <span>{social.platform}</span>
                      <FlaticonIcon
                        name="fi-rr-arrow-up-right-from-square"
                        className="text-xs text-crimson-400"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-sm bg-crimson-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-crimson-500 cursor-pointer"
                >
                  เข้าใจแล้ว
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
