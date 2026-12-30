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

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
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
      <div ref={containerRef} className="inline-flex items-center gap-2.5">
        <span className="h-2 w-2 rounded-full bg-crimson-500 animate-pulse" />
        <span className="font-mono text-xs tracking-[0.22em] text-crimson-400 uppercase">
          NOW SHOWING • หอประชุมใหญ่ มก.
        </span>
      </div>
    );
  }

  const units = [
    { label: "วัน", value: timeLeft ? pad2(timeLeft.days) : "--" },
    { label: "ชม.", value: timeLeft ? pad2(timeLeft.hours) : "--" },
    { label: "นาที", value: timeLeft ? pad2(timeLeft.minutes) : "--" },
    { label: "วินาที", value: timeLeft ? pad2(timeLeft.seconds) : "--" },
  ];

  return (
    <div ref={containerRef} className="inline-flex items-baseline gap-4 sm:gap-6">
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-baseline gap-4 sm:gap-6">
          <div className="flex flex-col">
            <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-white tabular-nums leading-none">
              {unit.value}
            </span>
            <span className="mt-1.5 text-[11px] text-zinc-400">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span
              className="font-display text-xl sm:text-2xl text-crimson-500/70 select-none"
              aria-hidden="true"
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
