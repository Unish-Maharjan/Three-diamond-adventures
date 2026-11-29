"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Teamhero() {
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
          src="/team/team-1.jpg"
          alt="Snow-capped Himalayan mountain range under a deep teal morning sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/35 via-black/15 to-black/75"
        />
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent"
        /> */}
      </div>

      {/* Text positioned clearly above the cloud transition */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1920px]
       items-end justify-center px-[5%] pb-48 sm:pb-56 md:pb-44 lg:pb-52">
        <div className="hero-copy w-full text-center">
          <h1 className="mx-auto max-w-[20ch] font-oswald text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-[60px]">
            <span className="block">The people</span>
            <span className="mt-1 block">behind every journey</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
