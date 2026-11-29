"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Trekkinghero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-bg", { scale: 1.025, opacity: 0.9, duration: 1.2 }, 0);
        tl.from(
          ".hero-copy",
          { y: 16, opacity: 0, duration: 0.75, clearProps: "transform,opacity" },
          0.2,
        );
      });
      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-labelledby="trekking-hero-heading"
      className="relative h-svh min-h-155 max-h-230 w-full overflow-hidden bg-white text-white"
    >
      {/* Background image */}
      <div className="hero-bg absolute inset-0 z-0">
        <Image
          src="/images/trekking-hero.jpg"
          alt="Snow-capped Himalayan mountain range under a deep teal morning sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[22%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r
           from-slate-950/45 via-slate-950/5 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent"
        />
      </div>

      <div className="relative z-30 mx-auto flex h-full max-w-[1920px] -mt-30 items-end px-[6%] pb-28 pt-32 sm:items-center sm:pb-12 md:px-[7%] lg:pb-0">
        <div className="hero-copy w-full max-w-[680px] text-left">
          <h1
            id="trekking-hero-heading"
            className="font-oswald text-[clamp(2.6rem,5.2vw,4.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-white"
          >
            <span className="block">Rooted in Nepal,</span>
            <span className="mt-2 block font-playfair text-[0.82em] font-normal italic normal-case leading-[1.08] tracking-[-0.035em]">
              made for high peaks.
            </span>
          </h1>
          <p className="mt-5 max-w-[48ch] font-sans text-sm leading-relaxed text-white/90 sm:text-base">
            Thoughtful Himalayan treks, led by local guides who know every trail.
          </p>
        </div>
      </div>
    </section>
  );
}
