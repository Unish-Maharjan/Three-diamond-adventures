"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

interface Testimonial {
  quote: string;
  author: string;
  expedition: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "An absolutely life-changing experience. The team's expertise and attention to detail made me feel safe every step of the way. I couldn't have achieved my dream without them.",
    author: "Sarah Mitchell",
    expedition: "K2 2023 Summiteer",
  },
  {
    quote:
      "From the initial planning to standing on the summit, Three Diamond exceeded all my expectations. Their guides are world-class and genuinely care about your success.",
    author: "James Chen",
    expedition: "Manaslu 2024 Summiteer",
  },
  {
    quote:
      "The Three Diamond experience was amazing from start to finish. The organization, team expertise, and staff are second to none. Thank you for preparing us and pushing our known limits.",
    author: "Glen Woodmanse",
    expedition: "Bespoke Training Programme 2024",
  },
  {
    quote:
      "Thank you from the bottom of my heart to the whole team, from the guides, the porters, the staff, the lodges, the food, and the base camps — everything was perfect. I felt reassured and supported the whole way.",
    author: "Carine Louyot",
    expedition: "Lobuche Peak Expedition 2024",
  },
  {
    quote:
      "Every acclimatisation rotation was timed to perfection. Having seasoned Himalayan leaders watching over weather windows and logistics gave our entire rope team quiet confidence at high camp.",
    author: "Marcus Lindqvist",
    expedition: "Ama Dablam Autumn Climb",
  },
];

const AUTO_SLIDE_SPEED = 45; // px per second

const wrapOffset = (x: number, loopWidth: number) => {
  if (loopWidth <= 0) return 0;
  const mod = ((x % loopWidth) + loopWidth) % loopWidth;
  return mod === 0 ? 0 : mod - loopWidth;
};

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      className="h-6 w-7 shrink-0 fill-primary"
    >
      <path d="M0 24V12.6L4.6 0H11L7.8 12.6H11V24H0ZM16.5 24V12.6L21.1 0H27.5L24.3 12.6H27.5V24H16.5Z" />
    </svg>
  );
}

function TestimonialCard({ quote, author, expedition }: Testimonial) {
  return (
    <article className="relative flex min-h-[380px] w-[285px] shrink-0 flex-col justify-between overflow-hidden rounded-[4px] border border-black/[0.04] bg-[#f4f4f2] p-8 sm:min-h-[420px] sm:w-[340px] sm:p-10 lg:w-[365px]">
      <div>
        <QuoteIcon />
        <p className="mt-7 font-sans text-[14px] leading-[1.7] text-[#606060] sm:text-[15px]">
          {quote}
        </p>
      </div>

      <footer className="mt-10 pt-2">
        <p className="font-sans text-[15px] font-semibold tracking-tight text-[#444] sm:text-base">
          {author}
        </p>
        <p className="mt-1 font-sans text-xs text-[#7c7c7c] sm:text-[13px]">
          {expedition}
        </p>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const autoSpeedFactorRef = useRef(1);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragLastXRef = useRef(0);
  const dragLastTimeRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const loopWidth = group.offsetWidth;

      if (!isDraggingRef.current && loopWidth > 0) {
        if (Math.abs(velocityRef.current) > 8) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.exp(-6 * dt);
        } else {
          velocityRef.current = 0;
          const targetFactor =
            !motionQuery.matches && !isHoveredRef.current ? 1 : 0;
          autoSpeedFactorRef.current +=
            (targetFactor - autoSpeedFactorRef.current) * Math.min(1, 8 * dt);
          offsetRef.current -=
            AUTO_SLIDE_SPEED * autoSpeedFactorRef.current * dt;
        }

        offsetRef.current = wrapOffset(offsetRef.current, loopWidth);
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = true;
    setIsDragging(true);
    velocityRef.current = 0;
    dragLastXRef.current = e.clientX;
    dragLastTimeRef.current = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const now = performance.now();
    const dx = e.clientX - dragLastXRef.current;
    const dt = Math.max((now - dragLastTimeRef.current) / 1000, 0.008);

    offsetRef.current = wrapOffset(offsetRef.current + dx, group.offsetWidth);
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;

    const instantVelocity = dx / dt;
    velocityRef.current = velocityRef.current * 0.4 + instantVelocity * 0.6;
    dragLastXRef.current = e.clientX;
    dragLastTimeRef.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full overflow-hidden bg-white py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1920px] px-[5%]">
        <SectionHeading
          id="testimonials-heading"
          title="The Three Diamond Experience"
        />
      </div>

      {/* Draggable infinite horizontal marquee with soft white edge fades */}
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") isHoveredRef.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(e) => e.preventDefault()}
        className={`relative mx-auto max-w-[1920px] select-none touch-pan-y overflow-hidden mask-[linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] sm:mask-[linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <div
            ref={groupRef}
            className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6"
          >
            {testimonials.map((item) => (
              <TestimonialCard key={item.author} {...item} />
            ))}
          </div>

          {/* Duplicate group for seamless infinite loop */}
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6"
          >
            {testimonials.map((item) => (
              <TestimonialCard key={`${item.author}-dup`} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
