"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { SCHEDULE_DAYS } from "@/data/eventData";
import { ScrollHandwrittenUnderline } from "./HandwritingMarks";

export function ScheduleSection() {
  const [activeDayId, setActiveDayId] = useState<"day1" | "day2">("day1");

  const activeDay =
    SCHEDULE_DAYS.find((d) => d.id === activeDayId) ?? SCHEDULE_DAYS[0];

  return (
    <section
      id="schedule"
      className="cinema-section-defer relative py-28 sm:py-36 bg-[#060608] border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <m.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              กำหนดการกิจกรรม
            </h2>
            <ScrollHandwrittenUnderline className="mt-1.5 w-44 sm:w-56" />
          </div>

          <p className="text-sm text-zinc-400">{activeDay.venue}</p>
        </m.div>

        {/* Minimal Text-Only Day Tabs */}
        <div
          className="mt-12 flex flex-wrap items-end gap-8 sm:gap-12 border-b border-white/10"
          role="tablist"
          aria-label="เลือกวันกำหนดการ"
        >
          {SCHEDULE_DAYS.map((day) => {
            const isSelected = day.id === activeDayId;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveDayId(day.id)}
                className={`relative pb-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span className="block font-mono text-[11px] tracking-[0.22em] text-crimson-500 uppercase">
                  {day.dayLabel}
                </span>
                <span className="mt-1 block text-lg sm:text-2xl font-semibold">
                  {day.dateThai}
                </span>
                <span
                  className={`absolute inset-x-0 -bottom-[1px] h-[2px] origin-left bg-crimson-500 transition-transform duration-300 ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Clean Hairline Screening List */}
        <AnimatePresence mode="wait">
          <m.ol
            key={activeDay.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 divide-y divide-white/10"
          >
            {activeDay.items.map((item) => {
              const isBreak = item.type === "break";
              const isHighlight = Boolean(item.highlight);

              return (
                <m.li
                  key={item.id}
                  initial={{ opacity: 0.2, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 sm:py-6 transition-colors ${
                    isBreak ? "opacity-55" : ""
                  }`}
                >
                  {/* Timecode Column */}
                  <div className="sm:col-span-4 lg:col-span-3 flex items-center gap-2.5">
                    {isHighlight && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-crimson-500 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`font-mono text-xs sm:text-sm tabular-nums ${
                        isHighlight
                          ? "text-crimson-400 font-semibold"
                          : "text-zinc-400"
                      }`}
                    >
                      {item.time}
                    </span>
                  </div>

                  {/* Content Column */}
                  <div className="sm:col-span-8 lg:col-span-9">
                    <h3
                      className={`leading-snug ${
                        isHighlight
                          ? "text-lg sm:text-xl font-semibold text-white"
                          : isBreak
                          ? "text-sm sm:text-base text-zinc-400"
                          : "text-base sm:text-lg font-medium text-zinc-100"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {item.speaker && (
                      <p className="mt-1 text-sm text-crimson-400/90">
                        {item.speaker}
                      </p>
                    )}

                    {item.subtitle && (
                      <p className="mt-1 font-hand text-base text-zinc-400">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </m.li>
              );
            })}
          </m.ol>
        </AnimatePresence>
      </div>
    </section>
  );
}
