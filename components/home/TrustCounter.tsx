"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  {
    id: "adventures",
    value: 1000,
    suffix: "+",
    label: "SUCCESSFUL ADVENTURES",
  },
  {
    id: "experience",
    value: 15,
    suffix: "+",
    label: "YEARS OF GUIDING EXPERIENCE",
  },
  {
    id: "success-rate",
    value: 100,
    suffix: "%",
    label: "SUCCESS RATE",
  },
];

function StatCard({ stat, inView }: { stat: StatItem; inView: boolean }) {
  const [current, setCurrent] = useState(stat.value);

  useEffect(() => {
    // Check for prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(stat.value);
      return;
    }

    if (!inView) {
      setCurrent(0);
      return;
    }

    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds animation

    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease-out cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(easeProgress * stat.value));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCurrent(stat.value);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [inView, stat.value]);

  // Keep server and browser output identical during hydration.
  const formattedNumber = current.toLocaleString("en-US");

  return (
    <div className="flex flex-col items-center justify-center text-center px-4">
      <span className="font-oswald text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal leading-none tracking-tight text-primary select-none">
        {formattedNumber}
        {stat.suffix}
      </span>
      <span className="font-sans text-[11px] sm:text-xs md:text-[13px] font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase text-neutral-600 mt-3 sm:mt-4 block">
        {stat.label}
      </span>
    </div>
  );
}

export default function TrustCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Only animate once
        }
      },
      {
        threshold: 0.25,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Trust and Reliability Statistics"
      className="w-full"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 md:gap-12 lg:gap-16 items-center justify-center">
        {STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} inView={inView} />
        ))}
      </div>
    </div>
  );
}
