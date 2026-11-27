"use client";

import { useEffect, useRef } from "react";
import Button from "../ui/Button";

const FRAME_COUNT = 300;
const FRAME_PATH = "/home/frames/ezgif-frame-";
const EASE = 0.12; // 0.05 = floaty, 0.2 = snappy

// Typography timing (all values are scroll progress, 0 to 1)
const TITLE_START = 0.6;   // headline starts revealing
const TITLE_END = 0.92;    // headline fully in; the last 8% is a "hold"
const WORD_DURATION = 0.4; // share of the window each word takes (higher = more overlap)
const BUTTON_START = 0.7;  // share of the window where the button starts

const LINES = [
  ["Find", "your", "trail,"],
  ["Start", "your", "journey!"],
];
const WORD_COUNT = LINES.flat().length;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);

export default function BunjeeDivider() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const shade = shadeRef.current;
    const button = buttonRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!section || !canvas || !shade || !button || !ctx) return;

    const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let disposed = false;
    let raf = 0;
    let last = 0;

    // ---------- drawing ----------
    const findFrame = (i: number) => {
      for (let k = i; k >= 0; k--) if (frames[k]) return frames[k];
      for (let k = i + 1; k < FRAME_COUNT; k++) if (frames[k]) return frames[k];
      return null;
    };

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const { width, height } = canvas;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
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

    // ---------- typography ----------
    const applyOverlay = (p: number) => {
      const t = clamp((p - TITLE_START) / (TITLE_END - TITLE_START));
      shade.style.opacity = String(t * 0.5);

      // Each word starts a little after the previous one, then eases out.
      const stagger = (1 - WORD_DURATION) / (WORD_COUNT - 1);
      words.forEach((el, i) => {
        const local = easeOutQuart(clamp((t - i * stagger) / WORD_DURATION));
        el.style.opacity = String(local);
        el.style.transform = `translate3d(0, ${(1 - local) * 115}%, 0) rotate(${(1 - local) * 6}deg)`;
      });

      const b = easeOutQuart(clamp((t - BUTTON_START) / (1 - BUTTON_START)));
      button.style.opacity = String(b);
      button.style.transform = `translate3d(0, ${(1 - b) * 28}px, 0)`;
      button.style.pointerEvents = b > 0.95 ? "auto" : "none";
    };

    // ---------- scroll -> eased progress ----------
    const getTarget = () => {
      const top = section.getBoundingClientRect().top;
      const travel = section.offsetHeight - window.innerHeight;
      return travel > 0 ? clamp(-top / travel) : 0;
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
      applyOverlay(current);

      if (current === target) {
        raf = 0;
        last = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // ---------- canvas sizing ----------
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.imageSmoothingQuality = "high";
      render(current * (FRAME_COUNT - 1));
    });
    ro.observe(canvas);

    // ---------- loading ----------
    const startIndex = Math.round(current * (FRAME_COUNT - 1));
    const order = Array.from({ length: FRAME_COUNT }, (_, i) => i).sort(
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
          if (Math.abs(i - pos) <= 1) render(pos);
        })
        .catch(() => {});
    });

    applyOverlay(current);
    window.addEventListener("scroll", start, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", start);
    };
  }, []);

  let wordIndex = 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Bungee jump sequence"
      className="relative h-[300svh] w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
        <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />

        <div
          ref={shadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black opacity-0"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-8 px-6 text-center">
          <h2
            aria-label="Find your trail, Start your journey!"
            className="max-w-5xl text-3xl font-bold uppercase leading-[1.1] tracking-wide text-white sm:text-5xl md:text-7xl lg:text-8xl"
          >
            {LINES.map((line, li) => (
              <span
                key={li}
                aria-hidden="true"
                className="flex flex-wrap justify-center gap-x-[0.28em]"
              >
                {line.map((word) => {
                  const idx = wordIndex++;
                  return (
                    // Outer span is the mask; inner span is what moves.
                    <span
                      key={word + idx}
                      className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
                    >
                      <span
                        ref={(el) => {
                          wordRefs.current[idx] = el;
                        }}
                        className="inline-block origin-bottom-left will-change-transform"
                        style={{ opacity: 0, transform: "translate3d(0, 115%, 0)" }}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>

          <div
            ref={buttonRef}
            className="will-change-[opacity,transform]"
            style={{ opacity: 0, transform: "translate3d(0, 28px, 0)", pointerEvents: "none" }}
          >
            <Button variant="primary" className="border border-white/80" size="lg">
              View Adventures
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}