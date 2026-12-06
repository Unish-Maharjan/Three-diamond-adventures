"use client";

import { useState } from "react";
import { ChevronDown, QuoteIcon, Star } from "lucide-react";
import { CHITWAN_FAQS } from "./activityData";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";
import { REVIEWS } from "../details/everestData";


export default function ActivityFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
    <section id="faq" aria-labelledby="activity-faq-heading" className="scroll-mt-24">
      <div className="mb-6">
        <h2
          id="activity-faq-heading"
          className="font-sans text-3xl font-bold tracking-tight text-[#173F32] sm:text-4xl"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <dl className="divide-y divide-[#A8B99A]/40 border-y border-[#A8B99A]/40">
        {CHITWAN_FAQS.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={item.question}>
              <dt>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-[#E9EDE3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#173F32]"
                >
                  <span className="font-sans text-base font-semibold text-[#173F32] sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#173F32] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </dt>
              {isOpen && (
                <dd className="border-t border-[#A8B99A]/30 pb-5 pt-4 font-sans text-base leading-relaxed text-[#244235]">
                  {item.answer}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
    <section id="reviews" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#173F32] sm:text-4xl">
              Traveler Reviews
            </h2>
          </div>
          <p className="flex items-center gap-1.5 font-sans text-sm text-[#315C45]">
            <Star
              aria-hidden="true"
              className="h-4 w-4 fill-[#fdbe01] text-[#fdbe01]"
            />
            <span className="font-semibold text-[#173F32]">4.9 out of 5</span>
            <span>from 128 reviews</span>
          </p>
        </div>

        <MobileDragCarousel className="md:grid-cols-3" gapClassName="gap-6">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#A8B99A]/45 bg-[#E9EDE3]/60 p-7 sm:p-8"
            >
              <div>
                <QuoteIcon className="fill-[#173f32]" />
                <p className="mt-6 font-sans text-base leading-relaxed text-[#244235] sm:text-lg">
                  {review.comment}
                </p>
              </div>

              <footer className="mt-8 pt-2">
                <p className="font-sans text-base font-semibold text-[#173F32]">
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
