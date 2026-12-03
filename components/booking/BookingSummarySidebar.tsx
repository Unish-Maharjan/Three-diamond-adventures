import Image from "next/image";
import { Clock } from "lucide-react";
import type { BookingTrek } from "./bookingData";

interface BookingSummarySidebarProps {
  trek: BookingTrek;
  travelers: number;
  tripType: "group" | "private";
  departureDate: string;
}

export default function BookingSummarySidebar({
  trek,
  travelers,
  tripType,
  departureDate,
}: BookingSummarySidebarProps) {
  const durationDays = Number.parseInt(trek.duration, 10) || 1;
  const startDate = departureDate ? new Date(`${departureDate}T00:00:00`) : null;
  const endDate = startDate
    ? new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + durationDays - 1)
    : null;

  const formatDate = (date: Date | null) =>
    date
      ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "Not selected";

  return (
    <aside className="lg:col-span-4">
      <div className="border border-slate-200 bg-white lg:sticky lg:top-24">
        {/*  Trek image + title  */}
        <div className="relative aspect-video bg-primary">
          <Image
            src={trek.image}
            alt={trek.title}
            fill
            sizes="(min-width: 1024px) 30vw, 92vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-primary to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h2 className="font-oswald text-2xl font-bold uppercase">{trek.title}</h2>
            <p className="mt-1 flex items-center gap-2 text-base">
              <Clock aria-hidden="true" className="h-4 w-4" />
              {trek.duration}
            </p>
          </div>
        </div>

        {/*  Booking details  */}
        <dl className="divide-y divide-slate-200 px-6 text-base">
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-slate-500">Start</dt>
            <dd className="font-semibold text-primary">{formatDate(startDate)}</dd>
          </div>
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-slate-500">End</dt>
            <dd className="font-semibold text-primary">{formatDate(endDate)}</dd>
          </div>
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-slate-500">Trip type</dt>
            <dd className="font-semibold text-primary">
              {tripType === "private" ? "Private trip" : "Group departure"}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-slate-500">Travelers</dt>
            <dd className="font-semibold text-primary">
              {travelers} {travelers === 1 ? "person" : "people"}
            </dd>
          </div>
        </dl>

        {/*  Total  */}
        <div className="border-t border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg font-semibold text-primary">Total</p>
            <p className="font-oswald text-2xl font-semibold text-primary">On request</p>
          </div>
          <p className="mt-1 text-sm text-slate-500">Our team prepares your quote</p>
        </div>
      </div>
    </aside>
  );
}