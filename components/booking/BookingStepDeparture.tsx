"use client";

import { Minus, Plus } from "lucide-react";
import { BOOKING_TREKS } from "./bookingData";
import BookingCalendar, { toLocalDateString } from "./BookingCalendar";

const MAX_TRAVELERS = 16;

interface BookingStepDepartureProps {
  selectedSlug: string;
  onChangeSlug: (slug: string) => void;
  tripType: "group" | "private";
  onChangeTripType: (type: "group" | "private") => void;
  departureDate: string;
  onChangeDepartureDate: (date: string) => void;
  travelers: number;
  onChangeTravelers: (count: number) => void;
  durationDays: number;
  formatDate: (value: string) => string;
  endDate: Date | null;
}

export default function BookingStepDeparture({
  selectedSlug,
  onChangeSlug,
  departureDate,
  onChangeDepartureDate,
  travelers,
  onChangeTravelers,
  durationDays,
  formatDate,
  endDate,
}: BookingStepDepartureProps) {
  return (
    <section className="border border-slate-200 bg-white">
      {/*  Header + selected dates  */}
      <div className="border-b border-slate-200 p-6">
        <h1 className="text-2xl font-semibold text-primary">Choose a departure</h1>
        <p aria-live="polite" className="mt-1 text-base text-slate-600">
          {departureDate && endDate
            ? `${formatDate(departureDate)} – ${formatDate(toLocalDateString(endDate))} · ${durationDays} days`
            : `Pick a start date for your ${durationDays}-day trip`}
        </p>
      </div>

      {/*  Package  */}
      <div className="border-b border-slate-200 p-6">
        <label htmlFor="booking-package" className="mb-2 block text-base font-medium text-primary">
          Package
        </label>
        <select
          id="booking-package"
          value={selectedSlug}
          onChange={(event) => onChangeSlug(event.target.value)}
          className="w-full border border-slate-300 bg-white px-4 py-3 text-base text-primary focus:border-primary focus:outline-none"
        >
          {BOOKING_TREKS.map((trek) => (
            <option key={trek.slug} value={trek.slug}>
              {trek.title}
            </option>
          ))}
        </select>
      </div>

      {/*  Calendar  */}
      <BookingCalendar
        departureDate={departureDate}
        onChangeDepartureDate={onChangeDepartureDate}
        durationDays={durationDays}
      />

      {/* Calendar legend */}
      <div className="flex gap-6 px-6 pb-6 text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-primary" />
          Start date
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-5 bg-[#C6A76B]/25" />
          Trip days
        </span>
      </div>

      {/*  Travelers  */}
      <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 p-6">
        <p className="text-lg font-semibold text-primary">Travelers</p>

        <div className="flex items-center border border-slate-300 bg-white">
          <button
            type="button"
            aria-label="Remove traveler"
            disabled={travelers <= 1}
            onClick={() => onChangeTravelers(travelers - 1)}
            className="flex h-12 w-12 items-center justify-center text-primary hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <Minus aria-hidden="true" className="h-4 w-4" />
          </button>
          <output aria-live="polite" className="w-12 text-center text-lg font-semibold text-primary">
            {travelers}
          </output>
          <button
            type="button"
            aria-label="Add traveler"
            disabled={travelers >= MAX_TRAVELERS}
            onClick={() => onChangeTravelers(travelers + 1)}
            className="flex h-12 w-12 items-center justify-center text-primary hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}