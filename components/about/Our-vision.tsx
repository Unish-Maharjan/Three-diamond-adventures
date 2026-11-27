"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const handlePositions = [
  "-left-1 -top-1",
  "left-1/2 -top-1 -translate-x-1/2",
  "-right-1 -top-1",
  "-left-1 top-1/2 -translate-y-1/2",
  "-right-1 top-1/2 -translate-y-1/2",
  "-left-1 -bottom-1",
  "left-1/2 -bottom-1 -translate-x-1/2",
  "-right-1 -bottom-1",
];

function FramedHeading({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative inline-block border border-white/85 px-6 py-2.5 sm:px-8 sm:py-3">
      {handlePositions.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`absolute h-1.5 w-1.5 bg-white ${pos}`}
        />
      ))}
      <h2
        id={id}
        className="font-oswald text-3xl font-bold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-4xl lg:text-[42px]"
      >
        {title}
      </h2>
    </div>
  );
}

export default function OurVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".vision-mountain",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          ".vision-hiker",
          { yPercent: 5 },
          {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.from(".vision-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      aria-labelledby="our-vision-heading"
      className="relative isolate flex min-h-[660px] w-full flex-col overflow-hidden
       bg-[#03254c] text-white md:min-h-[840px] lg:min-h-[720px]"
    >
      {/* Background Himalayan mountain layer */}
      <div className="vision-mountain pointer-events-none absolute inset-x-0 -top-[6%] 
      -z-20 h-[112%] w-full will-change-transform">
        <Image
          src="/about/ourvision/mountain.png"
          alt="Snow-capped Himalayan peaks beneath a deep blue sky"
          fill
          sizes="100vw"
          className="object-cover object-[center_46%]"
        />
      </div>

      {/* Subtle top sky & bottom trail scrims for crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#031c3c]/60 via-transparent to-[#020f20]/65"
      />

      {/* Foreground hiker & rocky ridge layer */}
      <div className="vision-hiker pointer-events-none absolute inset-x-0 -bottom-[6%] -z-10 h-[112%] w-full will-change-transform">
        <Image
          src="/about/ourvision/hiker.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[20%_82%] sm:object-[20%_78%]"
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-start px-[5%] pb-8 pt-16 sm:pb-10 sm:pt-20 md:pt-24">
        {/* Our Vision (right side) */}
        <div className="flex items-start justify-end">
          <div className="vision-reveal ml-auto flex max-w-[40ch] flex-col items-end text-right">
            <h1 className="text-7xl">Our Vision</h1>
            <p className="mt-5 font-sans text-sm leading-[1.7] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:mt-6 sm:text-base lg:text-[17px]">
              To inspire people to explore the breathtaking beauty of Nepal
              through unforgettable trekking and adventure experiences, while
              promoting responsible and sustainable travel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
