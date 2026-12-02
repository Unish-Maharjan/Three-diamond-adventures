"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { FAQ_ENTRIES } from "./faqData";

export default function FaqPageContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full bg-white">
      {/* Top Hero Banner */}
      <section className="relative flex min-h-[340px] items-end overflow-hidden bg-primary pt-28 pb-12 text-white sm:min-h-[380px] sm:pb-14">
        <Image
          src="/about/about.webp"
          alt="Himalayan mountain landscape in Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/45 to-black/75"
        />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-oswald text-4xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      {/* Accordion List */}
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
          {FAQ_ENTRIES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.number} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="w-8 shrink-0 font-oswald text-xl font-bold text-[#C6A76B]">
                      {item.number}
                    </span>
                    <span className="font-inter text-lg font-semibold tracking-tight text-primary sm:text-xl">
                      {item.question}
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
                    <div className="border-t border-slate-100 pt-4 pb-6 pl-12 sm:pl-14">
                      <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <section className="mt-14 bg-primary p-7 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                Have a question that isn&apos;t answered here?
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/85">
                Our Himalayan specialists are available to assist with route
                advice, custom itineraries, and logistics.
              </p>
            </div>
            <Button href="/contact" variant="primary-inverse" arrow>
              Contact Us
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
