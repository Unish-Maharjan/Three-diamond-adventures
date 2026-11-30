"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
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
const MAX_WAIT = 4000; // ms to wait for a photo before changing slides anyway

// Mountain-shaped mask. Each pair is [left %, peak height %]: edit these to reshape the ridge.
const peaks = [[0, 0], [12, 9], [22, 3], [37, 19], [49, 7], [62, 15], [74, 2], [87, 12], [100, 4]];

// The ridge is a fixed shape that slides up. Animating clip-path itself would
// repaint the whole screen every frame; moving a layer is done by the GPU.
// The mask is taller than the slide so the peaks can finish above the top edge.
const HEADROOM = Math.max(...peaks.map(([, h]) => h)) + 1;
const MASK_STYLE = {
  top: `-${HEADROOM}%`,
  height: `${100 + HEADROOM}%`,
  clipPath: `polygon(${peaks
    .map(([x, h]) => `${x}% ${((HEADROOM - h) / (100 + HEADROOM)) * 100}%`)
    .join(", ")}, 100% 100%, 0% 100%)`,
};
// Keeps the contents the size of the slide, inside the taller mask.
const INNER_STYLE = { height: `${(100 / (100 + HEADROOM)) * 100}%` };
const LAYERS = ".slide-mask, .slide-inner, .slide-image";

const wrap = (i: number) => (i + slides.length) % slides.length;
const include = (list: number[], ...items: number[]) =>
  items.every((i) => list.includes(i)) ? list : Array.from(new Set([...list, ...items]));

// Browser only. deviceMemory and connection are not available in Safari or Firefox.
const getDevice = () => {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const saveData = !!nav.connection?.saveData;
  const lite =
    saveData || (nav.hardwareConcurrency || 4) <= 2 || (nav.deviceMemory ?? 4) <= 2;
  return { saveData, lite };
};

// Shared by the text and the controls so their edges line up.
const container = "mx-auto w-full max-w-[1920px] px-[5%]";
const arrowButton =
  "flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-black/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white";

const getImage = (section: HTMLElement | null, index: number) =>
  section?.querySelectorAll(".slide")[index]?.querySelector("img");

export default function Hero() {
  const [active, setActive] = useState(0); // slide on screen
  const [target, setTarget] = useState(0); // slide asked for, may still be loading
  const [loaded, setLoaded] = useState([0]); // slides whose photo is in the page
  const sectionRef = useRef<HTMLElement>(null);
  const previous = useRef(0);
  const transition = useRef<gsap.core.Timeline | null>(null);
  const zoom = useRef<gsap.core.Tween | null>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const hovering = useRef(false);
  const waiting = useRef(false);
  const onScreen = useRef(true);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const move = (step: number) => setTarget((i) => wrap(i + step));

  // Single place that decides what is allowed to run.
  const syncPlayback = useCallback(() => {
    const off = !onScreen.current;
    transition.current?.paused(off);
    zoom.current?.paused(off);
    timer.current?.paused(off || hovering.current || waiting.current);
  }, []);

  // Stop animating once the hero is scrolled away, leaving the frames to the rest of the page.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      onScreen.current = entries[entries.length - 1].isIntersecting;
      syncPlayback();
    });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, [syncPlayback]);

  // Download and decode the requested photo first, then start the transition.
  useEffect(() => {
    waiting.current = target !== active;
    // The viewer went back before the change happened: restart a finished timer.
    if (!waiting.current && timer.current?.progress() === 1) timer.current.restart();
    syncPlayback();
    if (!waiting.current) return;

    let cancelled = false;
    let timeout = 0;
    Promise.race([
      getImage(sectionRef.current, target)?.decode(),
      new Promise((done) => (timeout = window.setTimeout(done, MAX_WAIT))),
    ])
      .catch(() => {})
      .then(() => {
        if (cancelled) return;
        setLoaded((list) => include(list, target));
        setActive(target);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [target, active, syncPlayback]);

  // When the current photo is ready, quietly fetch its neighbours.
  useEffect(() => {
    let cancelled = false;
    getImage(sectionRef.current, active)
      ?.decode()
      .catch(() => {})
      .then(() => {
        const { saveData, lite } = getDevice();
        if (cancelled || saveData) return;
        const next = wrap(active + 1);
        setLoaded((list) =>
          lite ? include(list, next) : include(list, next, wrap(active - 1)),
        );
      });
    return () => {
      cancelled = true;
    };
  }, [active]);

  useGSAP(
    () => {
      const all = gsap.utils.toArray<HTMLElement>(".slide");
      const next = all[active];
      const last = all[previous.current];
      const changed = next !== last;
      const q = gsap.utils.selector(next);
      const { lite } = getDevice();

      // Finish any running change before starting the next one
      transition.current?.progress(1).kill();
      zoom.current?.kill();
      timer.current?.kill();
      zoom.current = null;
      timer.current = null;

      gsap.set(all, { autoAlpha: 0, zIndex: 0 });
      gsap.set(last, { autoAlpha: 1, zIndex: 1 });
      gsap.set(next, { autoAlpha: 1, zIndex: 2 });
      // Release the GPU layers of slides that are out of sight
      all
        .filter((slide) => slide !== next && slide !== last)
        .forEach((slide) => gsap.set(slide.querySelectorAll(LAYERS), { clearProps: "transform" }));
      gsap.set(q(".slide-mask, .slide-inner"), { yPercent: 0 });
      gsap.set(q(".slide-text"), { y: 0, opacity: 1 });
      gsap.set(".slide-progress", { scaleX: 0 });
      previous.current = active;

      // Once covered, the old slide no longer needs to be drawn
      const tl = gsap.timeline({
        onComplete: () => {
          if (changed) gsap.set(last, { autoAlpha: 0 });
        },
      });
      transition.current = tl;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.from(next, { opacity: 0, duration: 0.4 });
        syncPlayback();
        return;
      }

      if (changed) {
        // New photo rises as a mountain ridge, old photo and text drift up.
        // The mask moves up while its contents move the opposite way, so they stay still.
        const reveal = { yPercent: 0, duration: 1.5, ease: "power3.inOut", force3D: true };
        tl.fromTo(q(".slide-mask"), { yPercent: 100 }, { ...reveal }, 0)
          .fromTo(q(".slide-inner"), { yPercent: -(100 + HEADROOM) }, { ...reveal }, 0)
          .to(last.querySelector(".slide-text"), { y: -50, opacity: 0, duration: 0.6 }, 0);
        if (!lite) tl.to(last.querySelector(".slide-image"), { ...reveal, yPercent: -10 }, 0);
      }

      if (!lite) {
        tl.fromTo(q(".slide-image"), { scale: 1.35, yPercent: 8 }, { scale: 1.05, yPercent: 0, duration: 1.8, ease: "power3.out", force3D: true }, 0);
        // Slow zoom while the slide is on screen
        zoom.current = gsap.to(q(".slide-image"), { scale: 1.12, delay: 1.8, duration: DELAY, ease: "none", force3D: true });
      }

      // On slow devices the first slide's text stays put, so it doesn't blink on load
      if (changed || !lite) {
        tl.fromTo(q(".slide-line"), { yPercent: 110, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12, ease: "power4.out", force3D: true }, 0.8)
          .fromTo(q(".slide-fade"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, force3D: true }, 1.1);
      }

      // Autoplay: the active dot fills up, then the next slide starts
      timer.current = gsap.fromTo(
        `.progress-${active}`,
        { scaleX: 0 },
        { scaleX: 1, duration: DELAY, ease: "none", force3D: true, paused: true, onComplete: () => move(1) },
      );
      syncPlayback();
    },
    { scope: sectionRef, dependencies: [active] },
  );

  const hover = (value: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = value;
    syncPlayback();
  };

  const endSwipe = (e: PointerEvent) => {
    if (!swipeStart.current) return;
    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;
    // Ignore mostly vertical drags
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Discover Nepal"
      aria-roledescription="carousel"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onPointerDown={(e) => (swipeStart.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={endSwipe}
      onPointerCancel={() => (swipeStart.current = null)}
      className="relative isolate h-svh min-h-155 w-full touch-pan-y select-none overflow-hidden bg-slate-900 text-white"
    >
      {slides.map((slide, index) => (
        <div key={slide.title} className={`slide absolute inset-0 overflow-hidden ${index ? "invisible" : ""}`}>
          <div className="slide-mask absolute inset-x-0" style={MASK_STYLE}>
            <div className="slide-inner absolute inset-x-0 bottom-0" style={INNER_STYLE}>
              <div className="slide-image absolute inset-0">
                {(index === active || index === target || loaded.includes(index)) && (
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    loading="eager"
                    fetchPriority={index === 0 ? "high" : index === target ? "auto" : "low"}
                    sizes="100vw"
                    draggable={false}
                    className="object-cover"
                  />
                )}
              </div>

              {/* Dark shading: left side, then bottom */}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-slate-950/25 to-transparent" />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent to-20%" />

              {/* Text */}
              <div className={`slide-text ${container} relative flex h-full flex-col justify-end pb-28 sm:pb-32`}>
                <div className="max-w-2xl">
                  <h1 className="max-w-xl text-balance font-oswald text-4xl leading-none font-bold uppercase tracking-tight [text-shadow:0_3px_6px_rgb(0_0_0/0.3)] sm:text-5xl lg:text-[60px]">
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
                    <Button href="/trekking">Explore Treks</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 sm:bottom-10">
        <div className={`${container} flex items-center justify-center gap-5 sm:justify-end`}>
          {/* Dots (hidden on mobile) */}
          <div role="group" aria-label="Choose a hero slide" className="hidden items-center gap-2 sm:flex">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setTarget(index)}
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