"use client";

import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";
import DetailsSectionHeader from "./DetailsSectionHeader";
import { FAQ_ITEMS, REVIEWS } from "./everestData";

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      className="h-6 w-7 shrink-0 fill-primary"
    >
      <path d="M0 24V12.6L4.6 0H11L7.8 12.6H11V24H0ZM16.5 24V12.6L21.1 0H27.5L24.3 12.6H27.5V24H16.5Z" />
    </svg>
  );
}

export default function DetailsFaqAndReviews() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* FAQs */}
      <section id="faq" className="scroll-mt-24">
        <DetailsSectionHeader
          eyebrow=""
          title="Frequently Asked Questions"
        />
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden -2xl border border-slate-200/80 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
                >
                  <span className="font-sans text-sm font-semibold text-primary sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#C6A76B]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pt-3 pb-4">
                    <p className="font-sans text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Traveler Reviews */}
      <section id="reviews" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-1 font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
              Traveler Reviews
            </h2>
          </div>
          <p className="flex items-center gap-1.5 font-sans text-sm text-slate-500">
            <Star
              aria-hidden="true"
              className="h-4 w-4 fill-[#C6A76B] text-[#C6A76B]"
            />
            <span className="font-semibold text-primary">4.9 out of 5</span>
            <span>from 128 reviews</span>
          </p>
        </div>

        <MobileDragCarousel className="md:grid-cols-3" gapClassName="gap-6">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[4px] border border-black/[0.04] bg-[#f4f4f2] p-7 sm:p-8"
            >
              <div>
                <QuoteIcon />
                <p className="mt-6 font-sans text-[14px] leading-[1.7] text-[#606060] sm:text-[15px]">
                  {review.comment}
                </p>
              </div>

              <footer className="mt-8 pt-2">
                <p className="font-sans text-[15px] font-semibold tracking-tight text-[#444]">
                  {review.author}
                </p>
                <p className="mt-1 font-sans text-xs text-[#7c7c7c]">
                  {review.origin} • {review.date}
                </p>
              </footer>
            </article>
          ))}
        </MobileDragCarousel>
        <div className="mt-8 aspect-video overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
          <iframe
            className="h-full w-full"
            src="https://www.youtube-nocookie.com/embed/wH1a5Tihjic"
            title="Everest Base Camp trek video"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
