"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import {
  Clock,
  Coffee,
  Film,
  MapPin,
  Mic,
  Music,
  Sparkles,
  Star,
} from "lucide-react";
import {
  ACTIVITY_TYPE_META,
  type ActivityType,
  SCHEDULE_DAYS,
} from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

type FilterValue = "all" | "talk" | "screening" | "other";

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "ทั้งหมด" },
  { value: "talk", label: "เวทีเสวนา (Talk)" },
  { value: "screening", label: "รับชมเนื้อหา / ภาพยนตร์" },
  { value: "other", label: "การแสดง & พิธีการ" },
];

function getActivityIcon(type: ActivityType) {
  switch (type) {
    case "talk":
      return Mic;
    case "screening":
      return Film;
    case "performance":
      return Music;
    case "break":
      return Coffee;
    default:
      return Sparkles;
  }
}

export function ScheduleSection() {
  const [activeDayId, setActiveDayId] = useState<"day1" | "day2">("day1");
  const [filter, setFilter] = useState<FilterValue>("all");

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.55"],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const activeDay =
    SCHEDULE_DAYS.find((d) => d.id === activeDayId) ?? SCHEDULE_DAYS[0];

  const filteredItems = activeDay.items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "talk") return item.type === "talk";
    if (filter === "screening") return item.type === "screening";
    return (
      item.type === "performance" ||
      item.type === "special" ||
      item.type === "break"
    );
  });

  return (
    <section
      id="schedule"
      className="cinema-section-defer relative py-24 sm:py-32 bg-[#08080C] overflow-hidden"
    >
      {/* Pure CSS radial-gradient projector glow (zero GPU blur cost) */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-16 h-[420px] w-[780px] rounded-full ambient-crimson-glow"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Heading */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.28em] text-crimson-500 uppercase">
              <span>SCENE 03</span>
              <span className="h-[1px] w-10 bg-crimson-500/60" />
              <span className="text-zinc-400">SCREENING &amp; TALK PROGRAM</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              กำหนดการกิจกรรม
            </h2>
            <ScrollHandwrittenUnderline className="mt-1 w-48 sm:w-64" />
          </div>

          <p className="font-hand text-xl sm:text-2xl text-crimson-400 md:text-right">
            2 วันเต็ม! เสวนา + ฉายหนัง + ดนตรีสด
          </p>
        </m.div>

        {/* Day 1 / Day 2 Cinema Reel Switcher (CSS active bar — zero layoutId overhead) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {SCHEDULE_DAYS.map((day) => {
            const isSelected = day.id === activeDayId;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setActiveDayId(day.id)}
                className={`relative text-left rounded-sm border p-5 sm:p-6 transition duration-300 cursor-pointer overflow-hidden ${
                  isSelected
                    ? "border-crimson-500 bg-crimson-950/45 shadow-[0_0_40px_rgba(217,4,41,0.2)]"
                    : "border-white/12 bg-white/[0.025] hover:border-white/30 hover:bg-white/[0.05]"
                }`}
              >
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-crimson-500 transition-transform duration-300 ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-display text-2xl sm:text-3xl font-bold tracking-wider uppercase ${
                      isSelected ? "text-crimson-400" : "text-zinc-300"
                    }`}
                  >
                    {day.dayLabel}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
                    {day.reelCode}
                  </span>
                </div>

                <p className="mt-2 text-base sm:text-lg font-semibold text-white">
                  {day.dateThai}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {day.themeNote}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Day Venue Banner + Activity Type Filter */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-sm border border-white/10 bg-[#0D0D13] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5 text-sm text-zinc-200">
            <MapPin className="h-4 w-4 text-crimson-500 shrink-0" />
            <span className="font-medium text-white">{activeDay.venue}</span>
            <span className="hidden sm:inline text-zinc-500">•</span>
            <span className="hidden sm:inline font-mono text-xs text-crimson-400">
              {filteredItems.length} ช่วงกิจกรรม
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-crimson-600 text-white shadow-[0_0_16px_rgba(217,4,41,0.4)]"
                      : "border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical 35mm Scroll-Scrubbed Timeline */}
        <div ref={timelineRef} className="relative mt-10 pl-6 sm:pl-10">
          {/* Base track */}
          <div
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-white/10"
            aria-hidden="true"
          />
          {/* Scroll-scrubbed crimson playhead rail (fills down, rewinds up) */}
          <m.div
            style={{ scaleY: railScaleY }}
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-crimson-500 via-crimson-400 to-white shadow-[0_0_14px_rgba(239,35,60,0.85)] will-change-transform"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <m.div
              key={`${activeDay.id}-${filter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-4"
            >
              {filteredItems.map((item, idx) => {
                const meta = ACTIVITY_TYPE_META[item.type];
                const Icon = getActivityIcon(item.type);
                const isBreak = item.type === "break";

                return (
                  <m.div
                    key={item.id}
                    initial={{ opacity: 0.2, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx * 0.03, 0.12),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className={`absolute -left-[22px] sm:-left-[34px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                        item.highlight
                          ? "border-crimson-400 bg-crimson-500 shadow-[0_0_16px_rgba(239,35,60,0.95)]"
                          : isBreak
                          ? "border-zinc-700 bg-[#08080C]"
                          : "border-crimson-500/80 bg-[#08080C]"
                      }`}
                      aria-hidden="true"
                    />

                    <article
                      className={`group rounded-sm border transition duration-300 ${
                        item.highlight
                          ? "border-crimson-500/60 bg-gradient-to-r from-crimson-950/60 via-[#14080C] to-[#0D0D13] p-5 sm:p-6 shadow-[0_12px_40px_rgba(217,4,41,0.12)]"
                          : isBreak
                          ? "border-dashed border-white/10 bg-white/[0.015] px-5 py-3.5"
                          : "border-white/10 bg-[#0D0D13]/95 p-4 sm:p-5 hover:border-crimson-500/45 hover:bg-[#120B0E]"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          {/* Timecode & Activity Badge Row */}
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-crimson-400 tabular-nums">
                              <Clock className="h-3.5 w-3.5" />
                              {item.time}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.16em] uppercase ${meta.badgeClass}`}
                            >
                              <Icon className="h-3 w-3" />
                              {meta.shortLabel}
                            </span>

                            {item.highlight && (
                              <span className="inline-flex items-center gap-1 rounded-sm bg-crimson-600 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
                                <Star className="h-3 w-3 fill-current" />
                                HIGHLIGHT
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h3
                            className={`leading-snug ${
                              item.highlight
                                ? "text-lg sm:text-xl font-bold text-white"
                                : isBreak
                                ? "text-sm sm:text-base font-medium text-zinc-400"
                                : "text-base sm:text-lg font-semibold text-zinc-100"
                            }`}
                          >
                            {item.title}
                          </h3>

                          {/* Speaker / Performers / Subtitle */}
                          {item.speaker && (
                            <p className="text-sm text-crimson-300/95 font-medium">
                              {item.speaker}
                            </p>
                          )}
                          {item.subtitle && (
                            <p className="font-hand text-base sm:text-lg text-zinc-300">
                              {item.subtitle}
                            </p>
                          )}
                        </div>

                        {/* Scene Number Tag */}
                        <span className="hidden sm:inline-block shrink-0 font-mono text-[11px] tracking-[0.2em] text-zinc-600 group-hover:text-crimson-400/80 transition">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </article>
                  </m.div>
                );
              })}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
