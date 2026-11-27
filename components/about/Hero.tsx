"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-bg", { scale: 1.06, opacity: 0.85, duration: 1.5 }, 0);
        tl.from(
          ".hero-copy",
          { y: 24, opacity: 0, duration: 0.9, clearProps: "transform,opacity" },
          0.3,
        );
      });
      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-label="About Three Diamond Adventures"
      className="relative h-svh min-h-155 max-h-230 w-full overflow-hidden bg-white text-white"
    >
      {/* Background image */}
      <div className="hero-bg absolute inset-0 z-0">
        <Image
          src="/about/about.jpg"
          alt="Snow-capped Himalayan mountain range under a deep teal morning sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35"
        />
        {/* Fade Hero's bottom edge cleanly into pure white behind the clouds */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-white/75 to-white sm:h-40 md:h-48"
        />
      </div>

      {/* Text positioned clearly above the cloud transition */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1920px]
       items-end justify-center px-[5%] pb-48 sm:pb-56 md:pb-44 lg:pb-52">
        <div className="hero-copy w-full text-center">
          <h1 className="mx-auto max-w-[20ch] font-oswald text-4xl font-semibold uppercase 
          leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]
           sm:text-5xl md:text-6xl lg:text-7xl">
            Rooted in Nepal, built for high peaks.
          </h1>
        </div>
      </div>
    </section>
  );
}
