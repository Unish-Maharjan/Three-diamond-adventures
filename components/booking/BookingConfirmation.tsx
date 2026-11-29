import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import type { BookingTrek } from "./bookingData";

interface BookingConfirmationProps {
  referenceCode: string;
  trek: BookingTrek;
  fullName: string;
  email: string;
  travelers: number;
  tripType: "group" | "private";
  departureDate: string;
  grandTotal: number;
  dueToday: number;
  paymentMode: "deposit" | "full" | "reserve";
  onModify: () => void;
}

export default function BookingConfirmation({
  referenceCode, trek, fullName, email, travelers, tripType,
  departureDate, grandTotal, dueToday, paymentMode, onModify,
}: BookingConfirmationProps) {
  // 2026-11-29 -> 29 Nov 2026
  const date = departureDate
    ? new Date(`${departureDate}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "To be set";

  const details = [
    { label: "Departs", value: date },
    { label: "Travelers", value: travelers },
    { label: "Trip", value: tripType === "private" ? "Private" : "Group" },
  ];

  const payment = {
    deposit: `20% deposit, $${dueToday.toLocaleString()} due`,
    full: "Paying in full",
    reserve: "Pay later, $0 due now",
  }[paymentMode];

  return (
    <div className="mx-auto max-w-xl border-t-4 border-primary bg-white px-6 py-10 sm:px-10">
      {/* Status and reference */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="flex items-center gap-2 font-semibold text-emerald-700">
          <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
          Request received
        </p>
        <p className="font-mono text-slate-500">{referenceCode}</p>
      </div>

      <h2 className="mt-8 font-oswald text-4xl font-bold uppercase leading-tight text-primary sm:text-5xl">
        {trek.title}
      </h2>
      <p className="mt-4 break-words leading-7 text-slate-600">
        Thank you, {fullName || "Traveler"}. Your invoice and permit checklist will be sent to{" "}
        <span className="font-semibold text-slate-900">{email}</span>.
      </p>

      {/* Trip details */}
      <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 py-5">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-1 font-semibold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Total, set apart like a ticket stub */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-dashed border-slate-300 pt-5">
        <div>
          <p className="text-xs text-slate-500">Estimated total</p>
          <p className="mt-1 text-sm text-slate-700">{payment}</p>
        </div>
        <p className="font-oswald text-4xl font-bold tabular-nums text-primary">
          ${grandTotal.toLocaleString()}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <Button type="button" variant="primary" onClick={onModify}>
          Modify Booking
        </Button>
        <Link href="/trekking" className="group flex items-center gap-2 text-sm font-semibold text-primary">
          Browse more treks
          <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}