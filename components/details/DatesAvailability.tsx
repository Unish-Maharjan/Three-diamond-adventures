"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  UserRound,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { TRIP_AVAILABILITY } from "./everestData";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function CalendarMonth({
  month,
  selectedDate,
  returnDate,
  onSelectDate,
}: {
  month: Date;
  selectedDate: Date | null;
  returnDate: Date | null;
  onSelectDate: (date: Date) => void;
}) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div>
      {/* Month name */}
      <h3 className="mb-4 flex h-10 items-center justify-center text-lg font-semibold text-primary">
        {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </h3>

      <div className="grid grid-cols-7 text-center">
        {/* Weekday names */}
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="pb-2 text-sm font-medium text-slate-500">
            {weekday}
          </span>
        ))}

        {/* Empty cells before the 1st of the month */}
        {Array.from({ length: firstWeekday }, (_, index) => (
          <span key={`empty-${index}`} className="h-11" aria-hidden="true" />
        ))}

        {/* Days */}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const date = new Date(year, monthIndex, index + 1);
          const isPast = date < today;
          const isToday = date.getTime() === today.getTime();
          const isSelected = selectedDate?.getTime() === date.getTime();
          const isReturn = returnDate?.getTime() === date.getTime();
          const isInRange =
            selectedDate !== null &&
            returnDate !== null &&
            date > selectedDate &&
            date <= returnDate;

          return (
            <div
              key={index + 1}
              className={`flex h-11 items-center justify-center ${
                isInRange ? "bg-[#C6A76B]/15" : ""
              }`}
            >
              <button
                type="button"
                disabled={isPast}
                aria-pressed={isSelected}
                aria-label={date.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                onClick={() => onSelectDate(date)}
                className={`h-10 w-10 rounded-md text-sm transition-colors disabled:cursor-not-allowed disabled:text-slate-300 ${
                  isSelected
                    ? "bg-primary font-semibold text-white"
                    : isReturn
                      ? "bg-[#C6A76B]/30 font-semibold text-primary"
                      : isToday
                        ? "border border-[#C6A76B] font-semibold text-primary hover:bg-slate-100"
                        : "text-primary hover:bg-slate-100 disabled:hover:bg-transparent"
                }`}
              >
                {index + 1}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DatesAvailability() {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [travelers, setTravelers] = useState(1);

  let returnDate: Date | null = null;
  if (selectedDate) {
    returnDate = new Date(selectedDate);
    returnDate.setDate(returnDate.getDate() + TRIP_AVAILABILITY.durationDays - 1);
  }

  const nextMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth() + 1,
    1,
  );

  const moveMonth = (amount: number) => {
    setVisibleMonth(
      new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + amount, 1),
    );
  };

  return (
    <section
      id="availability"
      aria-labelledby="availability-section-heading"
      className="scroll-mt-24"
    >
      <div className="border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 sm:py-5">
          <h2
            id="availability-section-heading"
            className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary"
          >
            Departures
          </h2>
          <Link
            href="/bookings"
            className="inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            <UserRound aria-hidden="true" className="h-4 w-4" />
            Private trip
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Selected dates summary */}
        <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:gap-5 sm:px-6">
          <div className="flex w-16 shrink-0 flex-col border border-slate-200 bg-white text-center">
            <span className="bg-primary py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {selectedDate
                ? selectedDate.toLocaleDateString("en-US", { month: "short" })
                : "Date"}
            </span>
            <span className="py-1.5 font-oswald text-2xl font-bold text-primary">
              {selectedDate ? selectedDate.getDate() : "—"}
            </span>
          </div>

          <div className="min-w-0">
            {selectedDate && returnDate ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Selected Trip ({TRIP_AVAILABILITY.durationDays} Days)
                </p>
                <p className="mt-1 font-sans text-sm font-semibold text-primary sm:text-base">
                  {formatDate(selectedDate)} – {formatDate(returnDate)}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Choose Departure
                </p>
                <p className="mt-1 font-sans text-sm text-slate-600">
                  Select a start date from the calendar below.
                </p>
              </>
            )}
          </div>
        </div>

        {/*  Calendar  */}
        <div className="relative p-6">
          <button
            type="button"
            aria-label="Show previous month"
            onClick={() => moveMonth(-1)}
            className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center text-primary hover:bg-slate-100"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Show next month"
            onClick={() => moveMonth(1)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center text-primary hover:bg-slate-100"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <CalendarMonth
              month={visibleMonth}
              selectedDate={selectedDate}
              returnDate={returnDate}
              onSelectDate={setSelectedDate}
            />
            {/* Second month only shows on large screens */}
            <div className="hidden lg:block">
              <CalendarMonth
                month={nextMonth}
                selectedDate={selectedDate}
                returnDate={returnDate}
                onSelectDate={setSelectedDate}
              />
            </div>
          </div>
        </div>

        {/* Footer: travelers + actions */}
        <div className="flex flex-col gap-5 border-t border-slate-200 bg-slate-50 px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Travelers
            </p>
            <div className="flex w-fit items-center border border-slate-300 bg-white">
              <button
                type="button"
                aria-label="Remove one traveler"
                disabled={travelers <= 1}
                onClick={() => setTravelers(travelers - 1)}
                className="flex h-11 w-11 items-center justify-center text-primary transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                <Minus aria-hidden="true" className="h-4 w-4" />
              </button>
              <span aria-live="polite" className="w-12 text-center text-base font-semibold text-primary">
                {travelers}
              </span>
              <button
                type="button"
                aria-label="Add one traveler"
                disabled={travelers >= TRIP_AVAILABILITY.maxTravelers}
                onClick={() => setTravelers(travelers + 1)}
                className="flex h-11 w-11 items-center justify-center text-primary transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <Button
            href="/booking/everest-base-camp"
            disabled={!selectedDate}
            variant="primary"
            className="h-12! w-full! px-6! sm:w-auto!"
          >
            Confirm dates
          </Button>
        </div>
      </div>
    </section>
  );
}
