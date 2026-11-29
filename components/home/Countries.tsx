"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const destinations = [
  {
    name: "Nepal",
    image: "/home/countries/nepal.jpg",
    tagline: "Sacred Peaks & Legendary Trails",
    href: "/trekking",
  },
  {
    name: "Tibet",
    image: "/home/countries/tibet.jpg",
    tagline: "The Roof of the World",
    href: "/customize-trip",
  },
  {
    name: "Bhutan",
    image: "/home/countries/bhutan.jpg",
    tagline: "The Kingdom of the Thunder Dragon",
    href: "/customize-trip",
  },
];

export default function Countries() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="international-tours-heading"
      className="w-full bg-white py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1920px] px-[5%]">
        {/* Section Heading matching website typography */}
        <SectionHeading
          id="international-tours-heading"
          title="International Tours"
          subtitle="Embark on unforgettable journeys across borders."
        />

        {/* 3-Column Interactive Expanding Accordion */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="flex flex-col md:flex-row gap-4 sm:gap-6 h-auto
           md:h-125 lg:h-150 w-full"
        >
          {destinations.map((destination, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isOther = isAnyHovered && !isHovered;

            return (
              <div
                key={destination.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                className={`relative flex flex-col justify-end overflow-hidden
                   h-72 sm:h-88 md:h-full cursor-pointer transition-all 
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
                <div className="relative z-20 p-6 sm:p-8 flex flex-col items-center text-center pointer-events-none">
                  {/* Country Name */}
                  <h3 className="font-oswald text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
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
                      variant="light"
                      size="sm"
                      arrow
                      className="pointer-events-auto px-6 shadow-xl"
                    >
                      View Trips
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
