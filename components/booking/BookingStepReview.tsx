"use client";

import { CalendarDays, UsersRound } from "lucide-react";
import { BOOKING_ADDONS, HOTEL_TIERS, type BookingTrek } from "./bookingData";
import { toLocalDateString } from "./BookingCalendar";

interface BookingStepReviewProps {
  trek: BookingTrek;
  departureDate: string;
  endDate: Date | null;
  durationDays: number;
  travelers: number;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  passportNumber: string;
  emergencyContact: string;
  hotelTier: string;
  selectedAddons: string[];
  specialNotes: string;
  acceptedTerms: boolean;
  onChangeAcceptedTerms: (accepted: boolean) => void;
  onBack: () => void;
  formatDate: (value: string) => string;
}

export default function BookingStepReview(props: BookingStepReviewProps) {
  const travelerFields = [
    { label: "Full name", value: props.fullName },
    { label: "Email", value: props.email },
    { label: "Phone / WhatsApp", value: props.phone },
    { label: "Country", value: props.country },
    { label: "Passport number", value: props.passportNumber || "Not provided" },
    { label: "Emergency contact", value: props.emergencyContact || "Not provided" },
  ];

  const hotel = HOTEL_TIERS.find((tier) => tier.id === props.hotelTier)?.label;
  const extras = BOOKING_ADDONS.filter((addon) => props.selectedAddons.includes(addon.id))
    .map((addon) => addon.label)
    .join(", ");

  const stayFields = [
    { label: "Kathmandu hotel", value: hotel || "Not selected" },
    { label: "Extras", value: extras || "None" },
    { label: "Special requests", value: props.specialNotes || "None" },
  ];

  return (
    <section className="border border-slate-200 bg-white">
      {/* ---------- Header + trip ---------- */}
      <div className="border-b border-slate-200 bg-primary p-6 text-white">
        <h2 className="text-2xl font-semibold">Review your request</h2>
        <p className="mt-2 font-oswald text-xl font-bold uppercase tracking-wide text-[#C6A76B]">
          {props.trek.title}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
          <span className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            {props.formatDate(props.departureDate)} –{" "}
            {props.formatDate(props.endDate ? toLocalDateString(props.endDate) : "")}
          </span>
          <span className="inline-flex items-center gap-2">
            <UsersRound aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            {props.travelers} {props.travelers === 1 ? "traveler" : "travelers"}
          </span>
        </div>
      </div>

      {/*  Lead traveler  */}
      <div className="border-b border-slate-200 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-primary">Lead traveler</h3>
          <button
            type="button"
            onClick={props.onBack}
            className="text-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:text-[#C6A76B]"
          >
            Edit
          </button>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {travelerFields.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 break-words text-sm font-medium text-primary sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/*  Stay and extras  */}
      <div className="border-b border-slate-200 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-primary">Stay and extras</h3>
          <button
            type="button"
            onClick={props.onBack}
            className="text-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:text-[#C6A76B]"
          >
            Edit
          </button>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {stayFields.map((item) => (
            <div key={item.label} className={item.label === "Special requests" ? "sm:col-span-2" : ""}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 break-words text-sm font-medium text-primary sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/*  Terms  */}
      <div className="bg-slate-50 p-6">
        <p className="text-sm text-slate-600 sm:text-base">
          Our team will confirm the price and availability after reviewing your request.
        </p>
        <label className="mt-4 flex cursor-pointer items-start gap-3 border border-slate-200 bg-white p-4 text-sm text-slate-700 transition-colors hover:border-primary sm:text-base">
          <input
            type="checkbox"
            required
            checked={props.acceptedTerms}
            onChange={(event) => props.onChangeAcceptedTerms(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-primary"
          />
          I agree to Three Diamond Adventures&apos; booking terms, flexible date-change policy and
          permit regulations.
        </label>
      </div>
    </section>
  );
}