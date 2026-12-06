"use client";

import { useEffect, useRef } from "react";

const FRAME_COUNT = 103;
const FRAME_PATH = "/about/frames/ezgif-frame-";
const EASE = 0.12;
const MAX_DPR = 1.5; // 2x makes the canvas ~78% bigger for little visible gain
const CONCURRENCY = 4; // frames fetched/decoded at the same time
const FOCUS_Y = 0.55; // same vertical focus as before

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
    // Phones get every 2nd frame: half the memory/network, still smooth
    const step = window.matchMedia("(max-width: 767px)").matches ? 2 : 1;
    const count = Math.ceil(FRAME_COUNT / step);

    // Frames are stored already cropped + resized to the canvas size,
    // so drawing is a cheap 1:1 blit instead of a big scaled drawImage.
    const frames: (ImageBitmap | null)[] = new Array(count).fill(null);

    let disposed = false;
    let raf = 0;
    let last = 0;
    let visible = false;
    let started = false;
    let generation = 0; // invalidates in-flight loads after a resize
    let drawn = -1;
    let cw = 0;
    let ch = 0;
    let srcW = 0;
    let srcH = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const frameUrl = (i: number) =>
      `${FRAME_PATH}${String(i * step + 1).padStart(3, "0")}.webp`;

    const currentIdx = () => Math.round(current * (count - 1));

    const draw = () => {
      const idx = currentIdx();
      if (idx === drawn) return;
      let bmp = frames[idx];
      if (!bmp) {
        // nearest loaded frame as a fallback while the exact one loads
        for (let d = 1; d < count && !bmp; d++) {
          bmp = frames[idx - d] ?? frames[idx + d] ?? null;
        }
        if (!bmp) return;
        ctx.drawImage(bmp, 0, 0);
        return; // leave `drawn` unset so the exact frame is drawn once it arrives
      }
      ctx.drawImage(bmp, 0, 0);
      drawn = idx;
    };

    // ---- scroll progress (0 -> 1 as the section travels through the viewport) ----
    const computeTarget = () => {
      if (reducedMotion) return 0;
      const rect = container.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      return total > 0 ? clamp((window.innerHeight - rect.top) / total) : 0;
    };

    let target = computeTarget();
    let current = target;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16.7;
      last = now;

      const k = 1 - Math.pow(1 - EASE, dt / 16.7);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0005) current = target;

      draw();

      if (current === target) {
        raf = 0;
        last = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!visible || reducedMotion) return;
      target = computeTarget(); // one layout read per scroll event, not per frame
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // ---- loading ----
    const load = async () => {
      const gen = ++generation;
      frames.forEach((b) => b?.close());
      frames.fill(null);
      drawn = -1;
      if (!cw || !ch) return;

      try {
        if (!srcW) {
          // probe the native frame size once
          const probe = await createImageBitmap(await (await fetch(frameUrl(0))).blob());
          srcW = probe.width;
          srcH = probe.height;
          probe.close();
        }
        if (gen !== generation || disposed) return;

        // "cover" crop: only decode the part of the frame that is actually visible
        const scale = Math.max(cw / srcW, ch / srcH);
        const sw = Math.min(srcW, Math.round(cw / scale));
        const sh = Math.min(srcH, Math.round(ch / scale));
        const sx = Math.round((srcW - sw) * 0.5);
        const sy = Math.round((srcH - sh) * FOCUS_Y);

        const startIdx = currentIdx();
        const queue = reducedMotion
          ? [0]
          : Array.from({ length: count }, (_, i) => i).sort(
              (a, b) => Math.abs(a - startIdx) - Math.abs(b - startIdx),
            );

        const worker = async () => {
          while (queue.length && gen === generation && !disposed) {
            const i = queue.shift()!;
            try {
              const blob = await (await fetch(frameUrl(i))).blob();
              if (gen !== generation || disposed) return;
              const bmp = await createImageBitmap(blob, sx, sy, sw, sh, {
                resizeWidth: cw,
                resizeHeight: ch,
                resizeQuality: "medium",
              });
              if (gen !== generation || disposed) {
                bmp.close();
                return;
              }
              frames[i] = bmp;
              if (drawn === -1 || i === currentIdx()) {
                drawn = -1;
                draw();
              }
            } catch {
              /* skip a failed frame; nearest-frame fallback covers it */
            }
          }
        };

        await Promise.all(Array.from({ length: CONCURRENCY }, worker));
      } catch {
        /* probe failed: leave the canvas blank (white background) */
      }
    };

    // ---- sizing ----
    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const r = canvas.getBoundingClientRect();
      const w = Math.round(r.width * dpr);
      const h = Math.round(r.height * dpr);
      if (!w || !h || (w === cw && h === ch)) return false;
      cw = w;
      ch = h;
      canvas.width = w;
      canvas.height = h;
      return true;
    };

    const ro = new ResizeObserver(() => {
      if (!setSize() || !started) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(load, 250); // debounce re-decode at the new size
    });
    ro.observe(canvas);
    setSize();

    // Only load frames / react to scroll once the section is near the viewport
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) {
          started = true;
          target = computeTarget();
          current = target;
          load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(container);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      disposed = true;
      generation++;
      clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      frames.forEach((b) => b?.close());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-90 sm:h-100 md:h-110 lg:h-120 overflow-hidden bg-white ${className}`}
    >
      {/* Scroll-scrubbed cloud timelapse canvas */}
      <div aria-hidden="true" className="relative h-full w-full">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>

      {/* Top seamless blend into the section above */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/40 to-transparent sm:h-24 md:h-32" />

      {/* Bottom seamless blend into the section below */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/50 to-transparent sm:h-32 md:h-44" />
    </div>
  );
}