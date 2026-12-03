"use client";

import Image from "next/image";
import { useState } from "react";
import { BedDouble, ChevronDown, Clock, Mountain, Utensils } from "lucide-react";
import { ITINERARY_DAYS } from "./everestData";

const DAY_IMAGES = [
  "/home/hero/hero.png",
  "/home/hero/hero-1.jpg",
  "/home/hero/hero-2.jpg",
  "/home/hero/hero-3.jpg",
  "/home/product/product-1.jpg",
  "/home/product/product-2.jpg",
  "/home/product/product-3.jpg",
  "/home/product/product-4.jpg",
];

export default function DetailedItinerary() {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (day: number) => {
    setOpenDays((days) =>
      days.includes(day) ? days.filter((item) => item !== day) : [...days, day],
    );
  };

  return (
    <section id="detailed-itinerary" className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="font-sans text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Detailed Itinerary
        </h2>
      </div>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {ITINERARY_DAYS.map((item) => {
          const isOpen = openDays.includes(item.day);

          return (
            <li key={item.day}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleDay(item.day)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-slate-50"
              >
                <span className="flex items-center gap-4 sm:gap-6">
                  <span className="w-15 shrink-0 font-sans text-md font-bold text-primary sm:text-md lg:text-md">
                    Day {item.day}
                  </span>
                  <span className="font-sans text-lg font-medium text-black sm:text-lg">
                    {item.title}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 py-5 pl-16 sm:pl-[4.5rem]">
                  <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
                    {item.description}
                  </p>
                  <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden bg-slate-100 sm:aspect-[2/1]">
                    <Image
                      src={DAY_IMAGES[(item.day - 1) % DAY_IMAGES.length]}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 60vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="bg-slate-50 p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-slate-500">
                        <Mountain aria-hidden="true" className="h-4 w-4 text-secondary" />
                        Elevation
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-primary">
                        {item.elevation}
                      </dd>
                    </div>
                    <div className="bg-slate-50 p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-slate-500">
                        <Clock aria-hidden="true" className="h-4 w-4 text-secondary" />
                        Time
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-primary">
                        {item.duration}
                      </dd>
                    </div>
                    <div className="bg-slate-50 p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-slate-500">
                        <Utensils aria-hidden="true" className="h-4 w-4 text-secondary" />
                        Meals
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-primary">
                        {item.meals}
                      </dd>
                    </div>
                    <div className="bg-slate-50 p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-slate-500">
                        <BedDouble aria-hidden="true" className="h-4 w-4 text-secondary" />
                        Stay
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-primary">
                        {item.accommodation}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
