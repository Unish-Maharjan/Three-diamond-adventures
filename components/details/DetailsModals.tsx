"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, X } from "lucide-react";
import Button from "@/components/ui/Button";

export function RouteMapModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Everest Base Camp Route Map"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-white p-4 shadow-xl sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-oswald text-2xl font-bold uppercase text-primary">
            Everest Base Camp Route Map
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close route map"
            className="p-1.5 text-slate-500 hover:bg-slate-100 hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden bg-slate-50">
          <Image
            src="/images/route.webp"
            alt="Everest Base Camp trekking route map"
            fill
            sizes="(min-width: 1024px) 896px, 95vw"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export function InquiryModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book or Inquire Everest Base Camp Trek"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg  bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-oswald text-2xl font-bold uppercase text-primary">
            Everest Base Camp Inquiry
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="p-1.5 text-slate-500 hover:bg-slate-100 hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-emerald-100 text-emerald-700">
              <Check className="h-6 w-6" />
            </div>
            <h4 className="mt-4 font-oswald text-xl font-bold uppercase text-primary">
              Request Received
            </h4>
            <p className="mt-2 font-sans text-sm text-slate-600">
              Our Kathmandu expedition team will send you a tailored itinerary
              and departure confirmation within 24 hours.
            </p>
            <div className="mt-6">
              <Button
                type="button"
                variant="primary"
                onClick={onClose}
              >
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-4 space-y-4"
          >
            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                className="mt-1 w-full -xl border border-slate-200 px-3.5 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full -xl border border-slate-200 px-3.5 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  className="mt-1 w-full -xl border border-slate-200 px-3.5 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600">
                Notes or Group Size
              </label>
              <textarea
                rows={3}
                placeholder="Tell us your group size or any custom requests..."
                className="mt-1 w-full -xl border border-slate-200 px-3.5 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              fullWidth
              className="h-11! font-semibold!"
            >
              Confirm Inquiry
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
