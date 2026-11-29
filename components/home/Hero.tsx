"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "../ui/Button";

gsap.registerPlugin(useGSAP);

const slides = [
  {
    image: "/home/hero/hero.png",
    alt: "Snow-covered Himalayan peaks beneath a clear mountain sky",
    title: "Manaslu Circuit",
    accent: "Trek",
    description: "Cross remote mountain villages, ancient trails, and dramatic Himalayan passes on a journey around the magnificent Manaslu.",
  },
  {
    image: "/home/hero/hero-1.jpg",
    alt: "A trekker taking in the vast Himalayan mountain range",
    title: "Annapurna Base Camp",
    accent: "Trek",
    description: "Follow the trail into the heart of the Annapurna range, surrounded by towering peaks and unforgettable mountain scenery.",
  },
  {
    image: "/home/hero/hero-2.jpg",
    alt: "A dramatic Himalayan summit rising above the trail",
    title: "Everest Base Camp",
    accent: "Trek",
    description: "Journey through Sherpa villages, legendary trails, and breathtaking high-altitude landscapes toward the foot of the world's highest mountain.",
  },
  {
    image: "/home/hero/hero-3.jpg",
    alt: "The Himalayan mountains along the Mardi Himal trekking trail",
    title: "Mardi Himal",
    accent: "Trek",
    description: "Discover quiet forest trails, alpine ridges, and remarkable close-up views of the Annapurna mountains on the way to Mardi Himal.",
  },
];

const DELAY = 6.5; // seconds per slide

// Mountain-shaped mask. y = 120 is fully hidden, y = 0 is fully shown.
// Each pair is [left %, peak height %]: edit these to reshape the ridge.
const peaks = [[0, 0], [12, 9], [22, 3], [37, 19], [49, 7], [62, 15], [74, 2], [87, 12], [100, 4]];
const ridge = (y: number) =>
  `polygon(${peaks.map(([x, h]) => `${x}% ${y - h}%`).join(", ")}, 100% 130%, 0% 130%)`;

// Shared by the text and the controls so their edges line up.
const container = "mx-auto w-full max-w-[1920px] px-[5%]";
const arrowButton =
  "flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-black/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white";

export default function Hero() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const previous = useRef(0);
  const transition = useRef<gsap.core.Timeline | null>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const hovering = useRef(false);
  const swipeStart = useRef<number | null>(null);

  const move = (step: number) => setActive((i) => (i + step + slides.length) % slides.length);

  useGSAP(
    () => {
      const all = gsap.utils.toArray<HTMLElement>(".slide");
      const next = all[active];
      const last = all[previous.current];
      const changed = next !== last;
      const q = gsap.utils.selector(next);

      // Finish any running change before starting the next one
      transition.current?.progress(1).kill();
      timer.current?.kill();
      gsap.killTweensOf(".slide-image");

      gsap.set(all, { autoAlpha: 0, zIndex: 0 });
      gsap.set(last, { autoAlpha: 1, zIndex: 1 });
      gsap.set(next, { autoAlpha: 1, zIndex: 2, clipPath: "none" });
      gsap.set(q(".slide-text"), { y: 0, opacity: 1 });
      gsap.set(".slide-progress", { scaleX: 0 });
      previous.current = active;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        transition.current = gsap.timeline().from(next, { opacity: 0, duration: 0.4 });
        return;
      }

      const tl = gsap.timeline();
      transition.current = tl;

      if (changed) {
        // New photo rises as a mountain ridge, old photo and text drift up
        tl.fromTo(next, { clipPath: ridge(120) }, { clipPath: ridge(0), duration: 1.5, ease: "power3.inOut" }, 0)
          .to(last.querySelector(".slide-image"), { yPercent: -10, duration: 1.5, ease: "power3.inOut" }, 0)
          .to(last.querySelector(".slide-text"), { y: -50, opacity: 0, duration: 0.6 }, 0);
      }

      tl.fromTo(q(".slide-image"), { scale: 1.35, yPercent: 8 }, { scale: 1.05, yPercent: 0, duration: 1.8, ease: "power3.out" }, 0)
        .fromTo(q(".slide-line"), { yPercent: 110, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12, ease: "power4.out" }, 0.8)
        .fromTo(q(".slide-fade"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 }, 1.1);

      // Slow zoom while the slide is on screen
      gsap.to(q(".slide-image"), { scale: 1.12, delay: 1.8, duration: DELAY, ease: "none" });

      // Autoplay: the active dot fills up, then the next slide starts
      timer.current = gsap.fromTo(
        `.progress-${active}`,
        { scaleX: 0 },
        { scaleX: 1, duration: DELAY, ease: "none", paused: hovering.current, onComplete: () => move(1) },
      );
    },
    { scope: sectionRef, dependencies: [active] },
  );

  const hover = (value: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = value;
    timer.current?.paused(value);
  };

  const endSwipe = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Discover Nepal"
      aria-roledescription="carousel"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onPointerDown={(e) => (swipeStart.current = e.clientX)}
      onPointerUp={endSwipe}
      onPointerCancel={() => (swipeStart.current = null)}
      className="relative isolate h-svh min-h-155 w-full touch-pan-y select-none overflow-hidden bg-slate-900 text-white"
    >
      {slides.map((slide, index) => (
        <div key={slide.title} className={`slide absolute inset-0 overflow-hidden ${index ? "invisible" : ""}`}>
          <div className="slide-image absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              sizes="100vw"
              draggable={false}
              className="object-cover"
            />
          </div>

          {/* Dark shading: left side, then bottom */}
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-slate-950/25 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent to-20%" />

          {/* Text */}
          <div className={`slide-text ${container} relative flex h-full flex-col justify-end pb-28 sm:pb-32`}>
            <div className="max-w-2xl">
              <h1 className="max-w-xl text-balance font-oswald text-4xl leading-none font-bold uppercase tracking-tight drop-shadow-md sm:text-5xl lg:text-[60px]">
                {[slide.title, slide.accent].map((line) => (
                  <span key={line} className="block overflow-hidden py-1">
                    <span className="slide-line block origin-left">{line}</span>
                  </span>
                ))}
              </h1>
              <p className="slide-fade mt-3 max-w-lg text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                {slide.description}
              </p>
              <div className="slide-fade mt-10">
                <Button href="#featured-trips-heading">Explore Treks</Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 sm:bottom-10">
        <div className={`${container} flex items-center justify-end gap-5`}>
          {/* Dots (hidden on mobile) */}
          <div role="group" aria-label="Choose a hero slide" className="hidden items-center gap-2 sm:flex">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                aria-current={active === index ? "true" : undefined}
                className={`relative h-1 cursor-pointer overflow-hidden rounded-full bg-white/40 transition-[width] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  active === index ? "w-12" : "w-4 hover:bg-white/80"
                }`}
              >
                <span className={`slide-progress progress-${index} absolute inset-0 origin-left bg-white`} style={{ transform: "scaleX(0)" }} />
              </button>
            ))}
          </div>

          {/* Counter */}
          <span className="text-xs text-white/85 tabular-nums">
            0{active + 1} <span className="text-white/45">/ 0{slides.length}</span>
          </span>

          {/* Arrows */}
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous hero slide" className={arrowButton}>
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next hero slide" className={arrowButton}>
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}