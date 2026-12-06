"use client";

import Image from "next/image";
import { useState } from "react";
import { BedDouble, ChevronDown, Compass, MapPin, Utensils } from "lucide-react";
import { DETAILED_ITINERARY } from "./activityData";

const DAY_IMAGES = [
  "/home/adventure/jungle.jpg",
  "/home/adventure/rafting.jpg",
  "/home/adventure/para.jpg",
  "/home/adventure/bungee-jumping.jpg",
];

export default function ActivityDetailedItinerary() {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (day: number) => {
    setOpenDays((days) =>
      days.includes(day) ? days.filter((item) => item !== day) : [...days, day],
    );
  };

  return (
    <section id="detailed-itinerary" className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="font-sans text-3xl font-bold tracking-tight text-[#173F32] sm:text-4xl">
          Detailed Itinerary
        </h2>
      </div>

      <ol className="divide-y divide-[#A8B99A]/40 border-y border-[#A8B99A]/40">
        {DETAILED_ITINERARY.map((item) => {
          const isOpen = openDays.includes(item.day);

          return (
            <li key={item.day}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleDay(item.day)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-[#E9EDE3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#173F32]"
              >
                <span className="flex items-center gap-4 sm:gap-6">
                  <span className="w-15 shrink-0 font-sans text-lg font-bold text-[#173F32]">
                    Day {item.day}
                  </span>
                  <span className="font-sans text-base font-semibold text-[#173F32] sm:text-lg">
                    {item.title}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#173F32] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#A8B99A]/30 py-5 pl-16 sm:pl-[4.5rem]">
                  <p className="font-sans text-base leading-relaxed text-[#244235] sm:text-lg">
                    {item.description}
                  </p>

                  <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden bg-[#E9EDE3] sm:aspect-[2/1]">
                    <Image
                      src={DAY_IMAGES[(item.day - 1) % DAY_IMAGES.length]}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 60vw, 90vw"
                      className="object-cover"
                    />
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="bg-[#E9EDE3] p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-[#315C45]">
                        <MapPin aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
                        Location
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-[#173F32]">
                        {item.location}
                      </dd>
                    </div>
                    <div className="bg-[#E9EDE3] p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-[#315C45]">
                        <Utensils aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
                        Meals
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-[#173F32]">
                        {item.meals.join(", ")}
                      </dd>
                    </div>
                    <div className="bg-[#E9EDE3] p-3">
                      <dt className="flex items-center gap-2 font-sans text-xs text-[#315C45]">
                        <BedDouble aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
                        Stay
                      </dt>
                      <dd className="mt-2 font-sans text-sm font-medium text-[#173F32]">
                        {item.accommodation}
                      </dd>
                    </div>
                  </dl>

                  {item.activities.length > 0 && (
                    <div className="mt-4">
                      <p className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#315C45]">
                        <Compass aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                        Activities
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 font-sans text-sm text-[#244235]">
                        {item.activities.map((act) => (
                          <li key={act}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
