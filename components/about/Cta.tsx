"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";

const FRAME_COUNT = 103;
const FRAME_PATH = "/about/frames/ezgif-frame-";
const EASE = 0.12;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

interface CloudsProps {
  className?: string;
}

export default function Clouds({ className = "" }: CloudsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!container || !canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let disposed = false;
    let raf = 0;
    let last = 0;

    const findFrame = (i: number) => {
      for (let k = i; k >= 0; k--) if (frames[k]) return frames[k];
      for (let k = i + 1; k < FRAME_COUNT; k++) if (frames[k]) return frames[k];
      return null;
    };

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const { width, height } = canvas;
      if (!width || !height || !img.naturalWidth || !img.naturalHeight) return;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      // Focus slightly lower than center (55%) to showcase both the snow peaks and swirling clouds
      ctx.drawImage(img, (width - w) * 0.5, (height - h) * 0.55, w, h);
    };

    const render = (pos: number) => {
      const base = Math.floor(pos);
      const mix = pos - base;
      const a = findFrame(base);
      if (!a) return;
      drawCover(a, 1);
      const b = frames[base + 1];
      if (b && mix > 0.01) drawCover(b, mix);
      ctx.globalAlpha = 1;
    };

    // Progress runs 0 -> 1 as the divider travels from bottom edge to top edge of the viewport
    const getTarget = () => {
      if (reducedMotion) return 0;
      const rect = container.getBoundingClientRect();
      const totalTravel = window.innerHeight + rect.height;
      return totalTravel > 0 ? clamp((window.innerHeight - rect.top) / totalTravel) : 0;
    };

    let target = getTarget();
    let current = target;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16.7;
      last = now;

      target = getTarget();
      const k = 1 - Math.pow(1 - EASE, dt / 16.7);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.00005) current = target;

      render(current * (FRAME_COUNT - 1));

      if (current === target) {
        raf = 0;
        last = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (!reducedMotion && !raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.imageSmoothingQuality = "high";
      render(current * (FRAME_COUNT - 1));
    });
    ro.observe(canvas);

    // Load frames outward from the current scroll position for instant first paint
    const startIndex = Math.round(current * (FRAME_COUNT - 1));
    const order = reducedMotion
      ? [0]
      : Array.from({ length: FRAME_COUNT }, (_, i) => i).sort(
          (a, b) => Math.abs(a - startIndex) - Math.abs(b - startIndex),
        );

    order.forEach((i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = `${FRAME_PATH}${String(i + 1).padStart(3, "0")}.jpg`;
      img
        .decode()
        .then(() => {
          if (disposed) return;
          frames[i] = img;
          const pos = current * (FRAME_COUNT - 1);
          if (Math.abs(i - pos) <= 1 || reducedMotion) render(pos);
        })
        .catch(() => {});
    });

    window.addEventListener("scroll", start, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", start);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-90 sm:h-100 md:h-110 lg:h-120 overflow-hidden bg-white ${className}`}
    >
      {/* Scroll-scrubbed cloud timelapse canvas with vertical alpha fade matching ImageDivider */}
      <div aria-hidden="true" className="relative h-full w-full 
      [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)]">
        <canvas ref={canvasRef} className="block h-full w-full grayscale" />
      </div>

      {/* Top seamless blend into the section above */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/40 to-transparent sm:h-24 md:h-32" />

      {/* Bottom seamless blend into the section below */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/50 to-transparent sm:h-32 md:h-44" />

      {/* Centered text and button */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        {/* Soft shade so the white text stays readable over the clouds */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-radial from-black/60 via-black/15 to-transparent to-70%"
        /> */}

        {/* <div className="relative flex max-w-2xl flex-col items-center text-center">
          <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl">
            Above the Clouds
          </h2>
          <p className="mt-3 max-w-md text-sm text-white drop-shadow-md sm:text-base">
            Follow Himalayan trails to the places where the sky begins.
          </p>
          <Button
            href="/contact"
            variant="primary"
            size="sm"
            className="mt-6 h-11! px-8!"
          >
            Plan Your Trek
          </Button>
        </div> */}
      </div>
    </div>
  );
}