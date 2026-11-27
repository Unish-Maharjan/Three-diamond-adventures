"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Intro() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-intro-copy", {
          y: 22,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our philosophy"
      className="relative w-full bg-white px-[5%] pb-20 sm:pb-28 md:pb-36"
    >
      <div className="mx-auto max-w-[1920px]">
        <p className="about-intro-copy mx-auto max-w-[50ch] text-center font-sans text-lg font-normal leading-[1.65] tracking-[-0.01em] text-slate-700 sm:text-xl md:text-[22px]">
          Founded on the belief that every Himalayan journey should honor the
          land and its people, Three Diamond Adventures pairs deep local
          expertise with thoughtful expedition craft. We guide travelers from
          timeless mountain villages to high-altitude passes, creating
          meaningful adventures built to stay with you forever.
        </p>
      </div>
    </section>
  );
}
