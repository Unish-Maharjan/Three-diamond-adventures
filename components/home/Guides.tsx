"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const guides = [
  {
    name: "Mingma David Sherpa",
    role: "Director & Expedition Leader",
    image: "/home/guides/guide-1.jpg",
    description:
      "Five world records, including the highest summit of K2 by a human. More than 35 ascents of 8,000-meter peaks and 14 of the world’s fourteen 8,000-meter summits.",
  },
  {
    name: "TJ",
    role: "Director & Expedition Leader",
    image: "/home/guides/guide-2.jpg",
    description:
      "Former British Army Commando turned record-breaking mountaineer, and the youngest to complete all 14 of the world’s highest 8,000-meter peaks and seven summits. He climbed five Pakistani 8,000ers in just 26 days.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Guides() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasSwitched = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const guide = guides[activeIndex];
  // First sentence is styled as the lead, the rest as body text
  const [lead, ...rest] = guide.description.split(/(?<=\.)\s+/);

  // Clicking the active portrait moves to the next guide
  const selectGuide = (index: number) => {
    hasSwitched.current = true;
    setActiveIndex(index === activeIndex ? (index + 1) % guides.length : index);
  };

  // Scroll: one-time reveal and a very light parallax
  // useGSAP(
  //   () => {
  //     const mm = gsap.matchMedia(sectionRef);

  //     mm.add("(prefers-reduced-motion: no-preference)", () => {
  //       gsap
  //         .timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 65%", once: true } })
  //         .fromTo(
  //           ".guide-frame",
  //           { clipPath: "inset(100% 0% 0% 0%)" },
  //           { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, stagger: 0.15, ease: "power4.inOut", clearProps: "clipPath" },
  //         )
  //         .from(".guide-copy", { y: 20, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.6);

  //       gsap.fromTo(
  //         ".guide-parallax",
  //         { yPercent: -2 },
  //         {
  //           yPercent: 2,
  //           ease: "none",
  //           scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
  //         },
  //       );
  //     });
  //   },
  //   { scope: sectionRef },
  // );

  // Switching guides: portrait settles, text lines rise in order
  useGSAP(
    () => {
      if (!hasSwitched.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".guide-line",
        { yPercent: 105 },
        { yPercent: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", overwrite: true },
      );
      gsap.fromTo(
        `[data-guide="${activeIndex}"] .guide-zoom`,
        { scale: 1.1 },
        { scale: 1, duration: 1.3, ease: "power3.out", overwrite: true },
      );
    },
    { scope: sectionRef, dependencies: [activeIndex] },
  );

  return (
    <section
      ref={sectionRef}
      id="meet-our-guides"
      aria-labelledby="guides-heading"
      className="overflow-hidden bg-white px-[5%] py-16 sm:py-20 md:py-24 lg:px-[8.5%]"
    >
      <SectionHeading id="guides-heading" title="Meet Our Guides" />

      <div className="mx-auto grid max-w-400 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-[8%]">
        {/* Portraits */}
        <div className="flex h-80 items-end justify-center gap-3 sm:h-115 sm:gap-4 lg:h-130 lg:justify-start lg:gap-5">
          {guides.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={item.name}
                type="button"
                data-guide={index}
                onClick={() => selectGuide(index)}
                aria-label={isActive ? `${item.name} selected. Show next guide` : `Show ${item.name}`}
                aria-pressed={isActive}
                className={`guide-frame relative shrink-0 cursor-pointer overflow-hidden bg-stone-200 transition-[width,height,filter,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#f47b3a] focus-visible:ring-offset-4 motion-reduce:transition-none ${
                  isActive
                    ? "h-75 w-46 sm:h-110 sm:w-68 lg:h-125 lg:w-80"
                    : "h-26 w-16 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 sm:h-38 sm:w-24 lg:h-44 lg:w-28"
                }`}
              >
                <div className="guide-parallax absolute inset-x-0 -inset-y-[3%]">
                  <div className="guide-zoom absolute inset-0">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 272px, 184px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Details: bottom edge lines up with the portraits on desktop */}
        <div aria-live="polite" className="guide-copy mx-auto max-w-xl text-center lg:mx-0 lg:self-end lg:text-left">
          <div className="overflow-hidden">
            {/* <p className="guide-line text-xs tabular-nums tracking-[0.2em] text-slate-500">
              {pad(activeIndex + 1)} / {pad(guides.length)}
            </p> */}
          </div>

          <div className="mt-6 overflow-hidden pb-2">
            <h3 className="guide-line font-oswald text-4xl font-medium leading-tight tracking-tight text-slate-950 sm:text-5xl xl:text-6xl">
              {guide.name}
            </h3>
          </div>

          <div className="overflow-hidden">
            <p className="guide-line text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {guide.role}
            </p>
          </div>

          <div className="mt-8 overflow-hidden pb-1">
            <p className="guide-line font-sans text-xl leading-relaxed text-slate-800 lg:text-2xl">
              {lead}
            </p>
          </div>

          <div className="mt-4 overflow-hidden">
            <p className="guide-line mx-auto max-w-[52ch] text-base leading-loose text-[#606060] lg:mx-0">
              {rest.join(" ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
