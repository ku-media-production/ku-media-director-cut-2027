"use client";

import { useEffect, useRef, useState } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { Clapperboard, Menu, Ticket, X } from "lucide-react";
import { EVENT_CONFIG } from "@/data/eventData";

const NAV_ITEMS = [
  { id: "hero", scene: "01", label: "ชื่องาน" },
  { id: "about", scene: "02", label: "หลักการ" },
  { id: "schedule", scene: "03", label: "กำหนดการ" },
  { id: "faq", scene: "04", label: "FAQ" },
  { id: "contact", scene: "05", label: "ติดต่อเรา" },
];

export function CinemaChrome({
  onOpenRegistration,
}: {
  onOpenRegistration: () => void;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Zero-reflow IntersectionObservers instead of window scroll + offsetTop
  useEffect(() => {
    const sentinel = sentinelRef.current;
    let sentinelObserver: IntersectionObserver | null = null;

    if (sentinel) {
      sentinelObserver = new IntersectionObserver(
        ([entry]) => {
          setScrolled(!entry.isIntersecting);
        },
        { threshold: 0 }
      );
      sentinelObserver.observe(sentinel);
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.15, 0.35],
      }
    );

    const observedElements: HTMLElement[] = [];
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) {
        sectionObserver.observe(el);
        observedElements.push(el);
      }
    }

    return () => {
      sentinelObserver?.disconnect();
      for (const el of observedElements) {
        sectionObserver.unobserve(el);
      }
      sectionObserver.disconnect();
    };
  }, []);

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    if (EVENT_CONFIG.registrationUrl) {
      window.open(EVENT_CONFIG.registrationUrl, "_blank", "noopener,noreferrer");
    } else {
      onOpenRegistration();
    }
  };

  return (
    <>
      {/* 40px top sentinel to detect scrolled navbar state with zero scroll listeners */}
      <div
        ref={sentinelRef}
        className="pointer-events-none absolute top-0 left-0 h-10 w-px"
        aria-hidden="true"
      />

      {/* Lightweight analog film grain (no mix-blend-overlay full-screen GPU pass) */}
      <div
        className="pointer-events-none fixed inset-0 z-30 film-grain opacity-60"
        aria-hidden="true"
      />

      {/* Top Scroll-Scrubbed Crimson Film Reel Progress Bar */}
      <m.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-crimson-700 via-crimson-500 to-white shadow-[0_0_16px_rgba(239,35,60,0.8)] will-change-transform"
        aria-hidden="true"
      />

      {/* Sticky Cinema Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,padding,border-color] duration-300 ${
          scrolled
            ? "bg-[#060608]/90 border-b border-white/10 backdrop-blur-md py-3"
            : "bg-gradient-to-b from-black/80 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Brand Slate */}
          <a href="#hero" className="group flex items-center gap-2.5 shrink-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-crimson-500/50 bg-crimson-600/20 text-crimson-400 transition group-hover:bg-crimson-600 group-hover:text-white">
              <Clapperboard className="h-4 w-4" />
            </span>
            <div className="leading-none whitespace-nowrap">
              <span className="block font-display text-sm sm:text-base font-bold tracking-[0.14em] text-white uppercase">
                THE DIRECTOR CUT{" "}
                <span className="text-crimson-500">&apos;27</span>
              </span>
              <span className="block mt-0.5 font-mono text-[9px] tracking-[0.22em] text-zinc-400 uppercase">
                KU MEDIA PRODUCTION
              </span>
            </div>
          </a>

          {/* Desktop Scene Navigation (CSS scaleX indicator — zero layoutId overhead) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="หลัก">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[10px] text-crimson-500">
                    {item.scene}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left bg-crimson-500 shadow-[0_0_10px_rgba(239,35,60,0.8)] transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCtaClick}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-crimson-500/70 bg-crimson-600/90 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(217,4,41,0.35)] transition hover:bg-crimson-500 cursor-pointer"
            >
              <Ticket className="h-3.5 w-3.5 shrink-0" />
              <span>{EVENT_CONFIG.registrationStatusLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-black/75 text-white cursor-pointer"
              aria-label="เปิดเมนู"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-white/10 bg-[#08080C]/98 px-4 py-4 space-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm ${
                  activeId === item.id
                    ? "bg-crimson-600/20 text-white border border-crimson-500/40"
                    : "text-zinc-300 hover:bg-white/5"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-crimson-400">
                  SCENE {item.scene}
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-sm bg-crimson-600 px-4 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              <Ticket className="h-4 w-4" />
              <span>{EVENT_CONFIG.registrationStatusLabel}</span>
            </button>
          </m.div>
        )}
      </header>

      {/* Right-Edge Vertical Scene Indicator (Desktop) */}
      <aside
        className="fixed right-5 top-1/2 z-30 hidden xl:flex -translate-y-1/2 flex-col items-end gap-3"
        aria-label="ตัวบอกตำแหน่งซีน"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-2.5 py-0.5"
              title={item.label}
            >
              <span
                className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-opacity ${
                  isActive
                    ? "text-crimson-400 opacity-100"
                    : "text-zinc-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {item.scene} {item.label}
              </span>
              <span
                className={`block transition-all duration-300 rounded-full ${
                  isActive
                    ? "h-2.5 w-6 bg-crimson-500 shadow-[0_0_12px_rgba(239,35,60,0.9)]"
                    : "h-1.5 w-2.5 bg-white/25 group-hover:bg-white/60"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
