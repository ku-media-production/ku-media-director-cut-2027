"use client";

import { useEffect, useRef, useState } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { FlaticonIcon } from "./FlaticonIcon";
import { EVENT_CONFIG } from "@/data/eventData";

const NAV_ITEMS = [
  { id: "about", label: "หลักการ" },
  { id: "schedule", label: "กำหนดการ" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "ติดต่อเรา" },
];

export function CinemaChrome({
  onOpenRegistration,
}: {
  onOpenRegistration: () => void;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    let sentinelObserver: IntersectionObserver | null = null;

    if (sentinel) {
      sentinelObserver = new IntersectionObserver(
        ([entry]) => setScrolled(!entry.isIntersecting),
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
          setActiveId(visible[0].target.id === "hero" ? "" : visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.2],
      }
    );

    const ids = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const observed: HTMLElement[] = [];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        sectionObserver.observe(el);
        observed.push(el);
      }
    }

    return () => {
      sentinelObserver?.disconnect();
      for (const el of observed) {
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
      <div
        ref={sentinelRef}
        className="pointer-events-none absolute top-0 left-0 h-10 w-px"
        aria-hidden="true"
      />

      {/* Minimal 2px crimson scroll progress hairline */}
      <m.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-crimson-500 will-change-transform"
        aria-hidden="true"
      />

      {/* Minimal Editorial Sticky Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,padding,border-color] duration-300 ${
          scrolled
            ? "bg-[#060608]/90 border-b border-white/10 backdrop-blur-md py-3.5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 transition hover:opacity-85"
          >
            THE DIRECTOR CUT{" "}
            <span className="text-crimson-500">&apos;27</span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="หลัก">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-xs tracking-wide whitespace-nowrap transition-colors ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-crimson-500 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCtaClick}
              className="hidden sm:inline-flex items-center whitespace-nowrap rounded-sm border border-crimson-500/60 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-crimson-500 hover:bg-crimson-600 cursor-pointer"
            >
              {EVENT_CONFIG.registrationStatusLabel}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center text-zinc-200 hover:text-white cursor-pointer"
              aria-label="เปิดเมนู"
            >
              {mobileMenuOpen ? (
                <FlaticonIcon name="fi-rr-cross-small" className="text-xl" />
              ) : (
                <FlaticonIcon name="fi-rr-menu-burger" className="text-lg" />
              )}
            </button>
          </div>
        </div>

        {/* Minimal Mobile Drawer */}
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-white/10 bg-[#060608]/98 px-5 py-5 space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 text-sm transition ${
                  activeId === item.id
                    ? "text-crimson-400 font-medium"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-3 w-full rounded-sm bg-crimson-600 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              {EVENT_CONFIG.registrationStatusLabel}
            </button>
          </m.div>
        )}
      </header>
    </>
  );
}
