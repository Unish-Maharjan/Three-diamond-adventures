"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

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

export default function Guides() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGuide = guides[activeIndex];

  const toggleGuide = () => {
    setActiveIndex((current) => (current + 1) % guides.length);
  };

  return (
    <section
      id="meet-our-guides"
      aria-labelledby="guides-heading"
      className="relative isolate overflow-hidden bg-white px-[5%] py-16 text-[#606060] sm:py-20 md:py-24 lg:px-[8.5%]"
    >
      {/* Section Header */}
      <SectionHeading id="guides-heading" title="Meet Our Guides" />

      <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-[8%]">
        {/* Left Column: Image Track */}
        <div className="relative mx-auto w-full max-w-[510px] lg:mx-0">
          {/* Bottom-aligned image track: images shrink and expand in place without swapping */}
          <div className="flex h-[320px] items-end justify-center gap-3 sm:h-[460px] sm:gap-4 lg:h-[520px] lg:justify-start lg:gap-5">
            {guides.map((guide, idx) => {
              const isActive = activeIndex === idx;

              return (
                <button
                  key={guide.name}
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      // Clicking the active expanded image shrinks it and reveals the other guide
                      toggleGuide();
                    } else {
                      // Clicking the inactive thumbnail expands it and shrinks the currently active image
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={
                    isActive
                      ? `Active guide: ${guide.name}. Click to shrink.`
                      : `Switch to ${guide.name}`
                  }
                  aria-pressed={isActive}
                  className={`group relative overflow-hidden bg-[#e5e4e1] text-left transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f47b3a] focus-visible:ring-offset-2 ${
                    isActive
                      ? "h-[300px] w-[185px] cursor-pointer opacity-100 shadow-xl grayscale-0 sm:h-[440px] sm:w-[270px] lg:h-[500px] lg:w-[320px]"
                      : "h-[105px] w-[66px] cursor-pointer opacity-65 grayscale shadow-sm hover:-translate-y-1 hover:opacity-100 hover:grayscale-0 sm:h-[150px] sm:w-[95px] lg:h-[175px] lg:w-[110px]"
                  }`}
                >
                  <Image
                    src={guide.image}
                    alt={guide.name}
                    fill
                    priority={idx === 0}
                    sizes={
                      isActive
                        ? "(min-width: 1024px) 320px, (min-width: 640px) 270px, 185px"
                        : "(min-width: 1024px) 110px, (min-width: 640px) 95px, 66px"
                    }
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Subtle depth gradient on the active card */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent transition-opacity duration-300 ${
                      isActive ? "opacity-30" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Guide Details */}
        <div
          key={activeGuide.name}
          className="mx-auto w-full max-w-[510px] pb-2 text-center animate-[guide-copy-in_650ms_cubic-bezier(0.22,1,0.36,1)_both] lg:mx-0 lg:max-w-[680px] lg:pb-0 lg:text-left"
        >
          <h3 className="font-lora text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
            {activeGuide.name}
          </h3>
          <p className="mt-2 text-sm font-medium text-slate-500 sm:text-base">
            {activeGuide.role}
          </p>
          <p className="mx-auto mt-5 max-w-[58ch] text-base leading-[1.75] text-[#606060] sm:mt-8 sm:text-lg lg:mx-0">
            {activeGuide.description}
          </p>
        </div>
      </div>
    </section>
  );
}
