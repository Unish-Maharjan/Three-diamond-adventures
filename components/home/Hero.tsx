"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "../ui/Button";

gsap.registerPlugin(useGSAP);

const slides = [
  {
    image: "/home/hero/hero.webp",
    alt: "Snow-covered Himalayan peaks beneath a clear mountain sky",
    region: "Manaslu",
    duration: "Approximately 14 Days",
    title: "Manaslu Circuit Trek.",
    location: "Gorkha, Nepal",
    destination: "Manaslu Circuit",
    elevation: "5,106m",
    href: "/trekking",
    routePath:
      "M 20 114 C 38 118, 44 92, 64 96 C 84 100, 78 72, 102 74 C 126 76, 120 48, 144 52 C 168 56, 162 28, 186 34 C 206 39, 210 26, 224 24",
    startX: 20,
    startY: 114,
    endX: 224,
    endY: 24,
  },
  {
    image: "/home/hero/hero-1.webp",
    alt: "A trekker taking in the vast Himalayan mountain range",
    region: "Annapurna",
    duration: "Approximately 11 Days",
    title: "Annapurna Base Camp.",
    location: "Annapurna Sanctuary, Nepal",
    destination: "Annapurna Base Camp",
    elevation: "4,130m",
    href: "/trekking",
    routePath:
      "M 24 116 C 52 120, 62 104, 84 108 C 108 112, 98 82, 122 76 C 146 70, 134 46, 158 44 C 180 42, 188 22, 218 28",
    startX: 24,
    startY: 116,
    endX: 218,
    endY: 28,
  },
  {
    image: "/home/hero/hero-2.webp",
    alt: "A dramatic Himalayan summit rising above the trail",
    region: "Khumbu",
    duration: "Approximately 14 Days",
    title: "Everest Base Camp.",
    location: "Sagarmatha, Nepal",
    destination: "Everest Base Camp",
    elevation: "5,364m",
    href: "/trekking",
    routePath:
      "M 18 112 C 42 102, 54 114, 74 92 C 94 70, 110 86, 130 64 C 150 42, 166 56, 184 36 C 202 18, 212 28, 228 20",
    startX: 18,
    startY: 112,
    endX: 228,
    endY: 20,
  },
  {
    image: "/home/hero/hero-3.webp",
    alt: "The Himalayan mountains along the Mardi Himal trekking trail",
    region: "Annapurna",
    duration: "Approximately 7 Days",
    title: "Mardi Himal Trek.",
    location: "Annapurna Ridge, Nepal",
    destination: "Mardi Himal",
    elevation: "4,500m",
    href: "/trekking",
    routePath:
      "M 22 108 C 46 90, 64 96, 86 78 C 108 60, 124 68, 148 48 C 170 30, 188 42, 206 28 C 214 22, 218 24, 222 26",
    startX: 22,
    startY: 108,
    endX: 222,
    endY: 26,
  },
];

const SLIDE_DURATION = 6.5;

// Mountain-shaped clip mask for slide transitions
const peaks = [
  [0, 0],
  [12, 9],
  [22, 3],
  [37, 19],
  [49, 7],
  [62, 15],
  [74, 2],
  [87, 12],
  [100, 4],
];
const HEADROOM = Math.max(...peaks.map(([, h]) => h)) + 1;
const MASK_STYLE = {
  top: `-${HEADROOM}%`,
  height: `${100 + HEADROOM}%`,
  clipPath: `polygon(${peaks
    .map(([x, h]) => `${x}% ${((HEADROOM - h) / (100 + HEADROOM)) * 100}%`)
    .join(", ")}, 100% 100%, 0% 100%)`,
};
const INNER_STYLE = { height: `${(100 / (100 + HEADROOM)) * 100}%` };

const labelStyle = {
  paintOrder: "stroke",
  stroke: "rgba(2, 6, 23, 0.85)",
  strokeWidth: 4,
  strokeLinejoin: "round",
} as const;

export default function Hero() {
  const [active, setActive] = useState(0);

  const rootRef = useRef<HTMLElement>(null);
  const previousRef = useRef(0);
  const transitionRef = useRef<gsap.core.Timeline | null>(null);
  const zoomRef = useRef<gsap.core.Tween | null>(null);
  const timerRef = useRef<gsap.core.Tween | null>(null);
  const hoveringRef = useRef(false);
  const onScreenRef = useRef(true);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  function syncPlayback() {
    const offScreen = !onScreenRef.current;
    transitionRef.current?.paused(offScreen);
    zoomRef.current?.paused(offScreen);
    timerRef.current?.paused(offScreen || hoveringRef.current);
  }

  function goToSlide(index: number) {
    setActive((index + slides.length) % slides.length);
  }

  // Pause animations when the hero is scrolled out of view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      onScreenRef.current = entries[entries.length - 1].isIntersecting;
      syncPlayback();
    });

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const allSlides = gsap.utils.toArray<HTMLElement>(".slide");
      const nextSlide = allSlides[active];
      const prevSlide = allSlides[previousRef.current];
      const hasChanged = nextSlide !== prevSlide;
      const select = gsap.utils.selector(nextSlide);

      transitionRef.current?.progress(1).kill();
      zoomRef.current?.kill();
      timerRef.current?.kill();

      gsap.set(allSlides, { autoAlpha: 0, zIndex: 0 });
      gsap.set(prevSlide, { autoAlpha: 1, zIndex: 1 });
      gsap.set(nextSlide, { autoAlpha: 1, zIndex: 2 });
      gsap.set(select(".slide-mask, .slide-inner"), { yPercent: 0 });
      gsap.set(select(".slide-text"), { y: 0, opacity: 1 });
      gsap.set(".slide-progress", { scaleX: 0 });
      previousRef.current = active;

      const tl = gsap.timeline({
        onComplete: () => {
          if (hasChanged) gsap.set(prevSlide, { autoAlpha: 0 });
        },
      });
      transitionRef.current = tl;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.from(nextSlide, { opacity: 0, duration: 0.4 });
        syncPlayback();
        return;
      }

      if (hasChanged) {
        tl.fromTo(
          select(".slide-mask"),
          { yPercent: 100 },
          { yPercent: 0, duration: 1.5, ease: "power3.inOut", force3D: true },
          0,
        )
          .fromTo(
            select(".slide-inner"),
            { yPercent: -(100 + HEADROOM) },
            { yPercent: 0, duration: 1.5, ease: "power3.inOut", force3D: true },
            0,
          )
          .to(
            prevSlide.querySelector(".slide-text"),
            { y: -50, opacity: 0, duration: 0.6 },
            0,
          )
          .to(
            prevSlide.querySelector(".slide-image"),
            { yPercent: -10, duration: 1.5, ease: "power3.inOut", force3D: true },
            0,
          )
          .fromTo(
            select(".slide-line"),
            { yPercent: 110, rotate: 5 },
            { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12, ease: "power4.out", force3D: true },
            0.8,
          )
          .fromTo(
            select(".slide-fade"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, force3D: true },
            1.1,
          );
      }

      tl.fromTo(
        select(".slide-image"),
        { scale: 1.35, yPercent: 8 },
        { scale: 1.05, yPercent: 0, duration: 1.8, ease: "power3.out", force3D: true },
        0,
      );

      zoomRef.current = gsap.to(select(".slide-image"), {
        scale: 1.12,
        delay: 1.8,
        duration: SLIDE_DURATION,
        ease: "none",
        force3D: true,
      });

      timerRef.current = gsap.fromTo(
        `.progress-${active}`,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_DURATION,
          ease: "none",
          force3D: true,
          paused: true,
          onComplete: () => goToSlide(active + 1),
        },
      );

      syncPlayback();
    },
    { scope: rootRef, dependencies: [active] },
  );

  function handlePointerEnd(e: PointerEvent) {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(active + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section
      ref={rootRef}
      aria-label="Discover Nepal"
      aria-roledescription="carousel"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveringRef.current = true;
        syncPlayback();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveringRef.current = false;
        syncPlayback();
      }}
      onPointerDown={(e) => {
        swipeStartRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={handlePointerEnd}
      onPointerCancel={() => {
        swipeStartRef.current = null;
      }}
      className="relative isolate h-svh min-h-[620px] w-full touch-pan-y select-none overflow-hidden bg-slate-900 text-white"
    >
      {/* Shared SVG glow filters for route maps */}
      <svg aria-hidden className="pointer-events-none absolute size-0 overflow-hidden">
        <defs>
          <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#fff" floodOpacity="0.85" />
            {/* <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="#fff" floodOpacity="0.95" /> */}
          </filter>
          <filter id="pin-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#FCBF01" floodOpacity="0.85" />
          </filter>
        </defs>
      </svg>

      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`slide absolute inset-0 overflow-hidden ${index === 0 ? "" : "invisible"}`}
        >
          <div className="slide-mask absolute inset-x-0" style={MASK_STYLE}>
            <div className="slide-inner absolute inset-x-0 bottom-0" style={INNER_STYLE}>
              <div className="slide-image absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  sizes="100vw"
                  draggable={false}
                  className="object-cover"
                />
              </div>

              {/* Balanced gradient overlays: clear mountain peaks, strong contrast at bottom, left & right */}
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/35 via-45% to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-r from-slate-950/55 via-slate-950/15 via-45% to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-l from-slate-950/45 via-slate-950/15 via-40% to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-b from-slate-950/35 to-transparent to-25%"
              />

              {/* Slide Content & Route Map */}
              <div className="slide-text relative mx-auto flex h-full w-full max-w-[1920px] flex-col items-center justify-end gap-4 px-[5%] pb-22 text-center sm:gap-5 sm:pb-26 md:flex-row md:items-end md:justify-between md:gap-8 md:pb-28 md:text-left">
                <div className="contents md:block md:max-w-2xl">
                  <div className="order-1">
                    <div className="slide-fade flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                      <span className="bg-[#d3aa0f] px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-950">
                        {slide.region}
                      </span>
                      <span className="border border-white/25 bg-slate-950/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white">
                        {slide.duration}
                      </span>
                    </div>

                    <h1 className="mx-auto mt-4 max-w-xl text-balance font-oswald text-4xl font-bold leading-tight tracking-tight drop-shadow sm:text-5xl md:mx-0 lg:text-[64px]">
                      <span className="block overflow-hidden py-1">
                        <span className="slide-line block origin-left">{slide.title}</span>
                      </span>
                    </h1>

                    <p className="slide-fade mt-2 text-sm text-white/80 sm:text-base">{slide.location}</p>
                  </div>

                  <div className="slide-fade order-3 md:mt-7">
                  <Button size="md" className="border border-white hover:border hover:border-primary">Explore Treks</Button>
                  </div>
                </div>

                {/* SVG Trekking Route Map */}
                <div
                  aria-hidden
                  className="slide-fade pointer-events-none order-2 w-72 self-center sm:w-80 md:order-last md:mb-6 md:w-96 md:self-auto lg:mb-8 lg:w-[480px] xl:w-[540px]"
                >
                  <svg viewBox="0 0 380 140" className="h-auto w-full font-sans">
                    <path
                      d={slide.routePath}
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#route-glow)"
                    />
                    
                    {/* Start Marker: Kathmandu */}
                    <g filter="url(#pin-glow)">
                      <circle
                        cx={slide.startX}
                        cy={slide.startY}
                        r="7.5"
                        fill="#FCBF01"
                        stroke="rgba(2, 6, 23, 0.45)"
                      />
                      <circle cx={slide.startX} cy={slide.startY} r="3" fill="#fff" />
                    </g>
                    <text
                      x={slide.startX + 15}
                      y={slide.startY + 4}
                      fill="#fff"
                      fontSize="12"
                      fontWeight="700"
                      strokeOpacity={0}
                      style={labelStyle}
                      className="translate-y-4 -translate-x-8"
                    >
                      Kathmandu
                    </text>
                   

                    {/* End Marker: Destination & Elevation */}
                    <g filter="url(#pin-glow)">
                      <circle
                        cx={slide.endX}
                        cy={slide.endY}
                        r="7.5"
                        fill="#FCBF01"
                        stroke="rgba(2, 6, 23, 0.45)"
                      />
                      <circle cx={slide.endX} cy={slide.endY} r="3" fill="#fff" />
                    </g>
                    
                    <text
                      x={slide.endX + 15}
                      y={slide.endY - 2}
                      fill="#fff"
                      fontSize="12"
                      fontWeight="700"
                      strokeOpacity={0}
                      style={labelStyle}
                    >
                      {slide.destination}
                    </text>
                    <text
                      x={slide.endX + 15}
                      y={slide.endY + 14}
                      fill="#fff"
                      fontSize="12"
                      fontWeight="700"
                      strokeOpacity={0}
                      style={labelStyle}
                    >
                      {slide.elevation}
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 sm:bottom-10">
        <div className="mx-auto flex w-full max-w-[1920px] items-end justify-between gap-4 px-[5%]">
          {/* Progress Bars & Counter */}
          <div className="pointer-events-auto flex items-center gap-4">
            <div role="group" aria-label="Choose a hero slide" className="flex items-center gap-1.5">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                  aria-current={active === index ? "true" : undefined}
                  className={`relative h-[3px] cursor-pointer overflow-hidden bg-white/30 transition-[width] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    active === index ? "w-10" : "w-5 hover:bg-white/60"
                  }`}
                >
                  <span
                    className={`slide-progress progress-${index} absolute inset-0 origin-left bg-[#C6A76B]`}
                    style={{ transform: "scaleX(0)" }}
                  />
                </button>
              ))}
            </div>

            <span className="font-mono text-xs tracking-widest text-white/85 tabular-nums">
              0{active + 1} <span className="text-white/45">/ 0{slides.length}</span>
            </span>
          </div>

          {/* Prev / Next Arrows */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(active - 1)}
              aria-label="Previous hero slide"
              className="flex h-10 w-10 items-center justify-center border border-white/25 bg-slate-950/45 text-white transition-colors hover:border-white/50 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(active + 1)}
              aria-label="Next hero slide"
              className="flex h-10 w-10 items-center justify-center border border-white/25 bg-slate-950/45 text-white transition-colors hover:border-white/50 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
