"use client";

import { useEffect, useRef, useState } from "react";
import { EVENT_CONFIG } from "@/data/eventData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isLive: false };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function CountdownTimer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let isVisible = true;
    let timerId: number | null = null;

    const update = () => setTimeLeft(calculateTimeLeft(EVENT_CONFIG.eventStartIso));

    const startTicking = () => {
      if (timerId !== null || document.hidden || !isVisible) return;
      update();
      timerId = window.setInterval(update, 1000);
    };

    const stopTicking = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) {
          startTicking();
        } else {
          stopTicking();
        }
      },
      { threshold: 0.01 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopTicking();
      } else if (isVisible) {
        startTicking();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    startTicking();

    return () => {
      stopTicking();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (timeLeft?.isLive) {
    return (
      <div
        ref={containerRef}
        className="inline-flex items-center gap-3 rounded-sm border border-crimson-500/50 bg-crimson-950/80 px-4 py-2.5"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-crimson-500 animate-pulse" />
        <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-white uppercase">
          NOW SHOWING • หอประชุมใหญ่ มก.
        </span>
      </div>
    );
  }

  const blocks = [
    { label: "DAYS", th: "วัน", value: timeLeft ? pad2(timeLeft.days) : "--" },
    { label: "HRS", th: "ชม.", value: timeLeft ? pad2(timeLeft.hours) : "--" },
    { label: "MIN", th: "นาที", value: timeLeft ? pad2(timeLeft.minutes) : "--" },
    { label: "SEC", th: "วินาที", value: timeLeft ? pad2(timeLeft.seconds) : "--" },
  ];

  return (
    <div ref={containerRef} className="inline-flex flex-col gap-2">
      <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] text-zinc-400 uppercase">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson-500 animate-pulse" />
        <span>PREMIERE COUNTDOWN // 24 FEB 2027 • 16:00</span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {blocks.map((block) => (
          <div
            key={block.label}
            className="relative flex flex-col items-center justify-center rounded-sm border border-white/12 bg-black/80 px-3 py-2.5 sm:px-4 sm:py-3 overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-crimson-500/70 to-transparent" />
            <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider text-white tabular-nums">
              {block.value}
            </span>
            <span className="mt-0.5 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-crimson-400 uppercase">
              {block.label}{" "}
              <span className="text-zinc-500 font-sans tracking-normal">
                ({block.th})
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
