"use client";

import { useState } from "react";
import { BedDouble, ChevronDown, Clock, Mountain, Utensils } from "lucide-react";
import { ITINERARY_DAYS } from "./everestData";

export default function DetailsItinerary() {
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const allDaysExpanded = openDays.length === ITINERARY_DAYS.length;

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const toggleAllDays = () => {
    setOpenDays(allDaysExpanded ? [] : ITINERARY_DAYS.map((item) => item.day));
  };

  return (
    <section id="itinerary" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="mt-1 font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
            Detailed Itinerary
          </h2>
        </div>
        <button
          type="button"
          onClick={toggleAllDays}
          className="cursor-pointer border border-slate-200 px-4 py-1.5 font-sans text-xs font-semibold text-primary transition-colors hover:border-slate-400/80 hover:bg-primary hover:text-white"
        >
          {allDaysExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
        {ITINERARY_DAYS.map((item) => {
          const isOpen = openDays.includes(item.day);
          return (
            <div key={item.day} className="bg-white">
              <button
                type="button"
                onClick={() => toggleDay(item.day)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
              >
                <div className="flex items-center gap-5 sm:gap-7">
                  <div className="flex w-9 shrink-0 flex-col items-center text-center">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                      Day
                    </span>
                    <span className="mt-0.5 font-oswald text-2xl font-bold leading-none text-[#C6A76B]">
                      {item.day}
                    </span>
                  </div>
                  <span className="font-inter text-lg font-semibold tracking-normal text-primary sm:text-xl">
                    {item.title}
                  </span>
                </div>

                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#C6A76B] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-slate-100 pt-5 pb-7 pl-14 sm:pl-16">
                    <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {item.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="bg-slate-50 px-4 py-3.5">
                        <Mountain
                          aria-hidden="true"
                          className="h-4 w-4 text-[#C6A76B]"
                        />
                        <p className="mt-2 font-sans text-xs font-medium text-primary sm:text-sm">
                          {item.elevation}
                        </p>
                      </div>
                      <div className="bg-slate-50 px-4 py-3.5">
                        <BedDouble
                          aria-hidden="true"
                          className="h-4 w-4 text-[#C6A76B]"
                        />
                        <p className="mt-2 font-sans text-xs font-medium text-primary sm:text-sm">
                          {item.accommodation}
                        </p>
                      </div>
                      <div className="bg-slate-50 px-4 py-3.5">
                        <Utensils
                          aria-hidden="true"
                          className="h-4 w-4 text-[#C6A76B]"
                        />
                        <p className="mt-2 font-sans text-xs font-medium text-primary sm:text-sm">
                          {item.meals}
                        </p>
                      </div>
                      <div className="bg-slate-50 px-4 py-3.5">
                        <Clock
                          aria-hidden="true"
                          className="h-4 w-4 text-[#C6A76B]"
                        />
                        <p className="mt-2 font-sans text-xs font-medium text-primary sm:text-sm">
                          {item.duration}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
