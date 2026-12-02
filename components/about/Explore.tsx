"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const destinations = [
  {
    name: "Trekking",
    image: "/images/trekking-hero.webp",
    tagline: "Sacred Peaks & Legendary Trails",
    href: "/trekking",
  },
  {
    name: "Expedition",
    image: "/images/expidition.webp",
    tagline: "The Roof of the World",
    href: "/expedition",
  },
  {
    name: "Activities",
    image: "/images/activity-hero.webp",
    tagline: "The Kingdom of the Thunder Dragon",
    href: "/activities",
  },
];

export default function Explore() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="international-tours-heading"
      className="w-full bg-white py-16 sm:py-20 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1920px] px-[5%]">
        {/* Section Heading matching website typography */}
        <SectionHeading
          id="international-tours-heading"
          title="Explore Nepal"
          subtitle="Some of the most unforgetable activites."
        />

        {/* Swipeable cards on mobile, expanding row on desktop */}
        <div
          role="region"
          aria-label="International tour destinations"
          aria-roledescription="carousel"
          onMouseLeave={() => setHoveredIndex(null)}
          className="flex w-full snap-x snap-mandatory flex-nowrap gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-6 md:h-125 md:flex-row md:overflow-visible md:pb-0 lg:h-150"
        >
          {destinations.map((destination, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isOther = isAnyHovered && !isHovered;

            return (
              <div
                key={destination.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${destinations.length}: ${destination.name}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                className={`relative flex h-72 w-[86%] shrink-0 snap-center flex-col justify-end overflow-hidden
                   sm:h-88 md:h-full md:w-auto md:shrink cursor-pointer transition-all 
                   duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  isHovered
                    ? "md:flex-[4] shadow-2xl z-10"
                    : isOther
                    ? "md:flex-[0.8] opacity-75  md:brightness-100"
                    : "md:flex-1 shadow-md"
                }`}
              >
                {/* Clickable Card Link covering the entire area */}
                <Link
                  href={destination.href}
                  className="absolute inset-0 z-10 focus-visible:outline-none 
                  focus-visible:ring-2 focus-visible:ring-[#C6A76B]
                   focus-visible:ring-offset-2"
                  aria-label={`Explore trips in ${destination.name}`}
                />

                {/* Background Image */}
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-700 ease-out ${
                    isHovered ? "scale-105" : "scale-100"
                  }`}
                  priority={index === 0}
                />

                {/* Gradient Overlays for Readability and Depth */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                    isHovered
                      ? "bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                      : "bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  }`}
                />

                {/* Content Overlay */}
                <div className="relative z-20 flex flex-col items-center p-4 text-center pointer-events-none sm:p-6">
                  {/* Category Name */}
                  <h3
                    className={`font-oswald font-bold uppercase tracking-wide text-white drop-shadow transition-all duration-500 ${
                      isOther
                        ? "text-xl sm:text-2xl lg:text-3xl"
                        : "text-3xl sm:text-4xl lg:text-5xl"
                    }`}
                  >
                    {destination.name}
                  </h3>

                  {/* Subtitle / Tagline */}
                  {/* <p
                    className={`mt-1 font-sans text-xs sm:text-sm text-white/80 transition-all duration-500 ${
                      isHovered
                        ? "opacity-100 max-h-12 translate-y-0"
                        : "opacity-80 md:opacity-0 md:max-h-0 md:translate-y-2 overflow-hidden"
                    }`}
                  >
                    {destination.tagline}
                  </p> */}

                  {/* Centered CTA Pill Button using the project's Button component */}
                  <div
                    className={`mt-4 transition-all duration-500 ${
                      isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-100 md:opacity-0 md:translate-y-3"
                    }`}
                  >
                    <Button
                      href={destination.href}
                      tabIndex={-1}
                      variant="primary"
                      size="sm"
                     
                      className="pointer-events-auto hover:border-white px-6 shadow-xl"
                    >
                      View More
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
