"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function toLocalDateString(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function BookingCalendar({
  departureDate,
  onChangeDepartureDate,
  durationDays,
}: {
  departureDate: string;
  onChangeDepartureDate: (date: string) => void;
  durationDays: number;
}) {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const selectedDate = departureDate ? new Date(`${departureDate}T00:00:00`) : null;
  const endDate = selectedDate
    ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + durationDays - 1)
    : null;

  const renderMonth = (month: Date) => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const offset = new Date(year, monthIndex, 1).getDay();
    const dayCount = new Date(year, monthIndex + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
      <div key={`${year}-${monthIndex}`}>
        <h3 className="mb-4 text-center font-sans text-sm font-semibold text-primary">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h3>
        <div className="grid grid-cols-7 text-center">
          {WEEKDAYS.map((day) => (
            <span key={day} className="pb-2 font-sans text-xs text-slate-500">
              {day}
            </span>
          ))}
          {Array.from({ length: offset }, (_, index) => (
            <span key={`blank-${index}`} className="h-10" aria-hidden="true" />
          ))}
          {Array.from({ length: dayCount }, (_, index) => {
            const date = new Date(year, monthIndex, index + 1);
            const isoDate = toLocalDateString(date);
            const isPast = date < today;
            const isSelected = selectedDate?.getTime() === date.getTime();
            const isInRange =
              selectedDate !== null &&
              endDate !== null &&
              date > selectedDate &&
              date <= endDate;

            return (
              <div
                key={isoDate}
                className={`flex h-10 items-center justify-center ${isInRange ? "bg-secondary/15" : ""}`}
              >
                <button
                  type="button"
                  disabled={isPast}
                  onClick={() => onChangeDepartureDate(isoDate)}
                  aria-pressed={isSelected}
                  className={`h-9 w-9 text-sm transition-colors disabled:cursor-not-allowed disabled:text-slate-300 ${
                    isSelected
                      ? "rounded-full bg-primary font-semibold text-white"
                      : "rounded-full text-primary hover:bg-slate-100 disabled:hover:bg-transparent"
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
  };

  const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);

  return (
    <div className="relative p-5 sm:p-7">
      <button
        type="button"
        aria-label="Previous month"
        onClick={() =>
          setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))
        }
        className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center text-primary hover:bg-slate-100 sm:left-7 sm:top-7"
      >
        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Next month"
        onClick={() =>
          setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))
        }
        className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center text-primary hover:bg-slate-100 sm:right-7 sm:top-7"
      >
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        {renderMonth(visibleMonth)}
        <div className="hidden lg:block">{renderMonth(nextMonth)}</div>
      </div>
    </div>
  );
}
