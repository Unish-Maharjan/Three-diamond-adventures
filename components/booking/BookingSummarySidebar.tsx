import Image from "next/image";
import { Calendar, Check, Mail, Phone, ShieldCheck } from "lucide-react";
import { INCLUDED_HIGHLIGHTS, type BookingTrek } from "./bookingData";

interface BookingSummarySidebarProps {
  trek: BookingTrek;
  travelers: number;
  baseSubtotal: number;
  hotelTotal: number;
  addonsTotal: number;
  groupDiscount: number;
  grandTotal: number;
  dueToday: number;
}

export default function BookingSummarySidebar({
  trek,
  travelers,
  baseSubtotal,
  hotelTotal,
  addonsTotal,
  groupDiscount,
  grandTotal,
  dueToday,
}: BookingSummarySidebarProps) {
  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 space-y-6">
        {/* Selected Trek & Live Pricing */}
        <div className="border border-slate-200/90 bg-white p-6 shadow-xs">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <Image
              src={trek.image}
              alt={trek.title}
              fill
              sizes="(min-width: 1024px) 30vw, 92vw"
              className="object-cover"
            />
            <span className="absolute top-3 left-3 bg-primary px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-white">
              {trek.duration}
            </span>
          </div>

          <h3 className="mt-4 font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
            {trek.title}
          </h3>
          {/* <p className="mt-1 font-sans text-xs text-slate-500">
            {trek.region} · {trek.maxAltitude}
          </p> */}

          {/* Price Breakdown */}
          <dl className="mt-5 space-y-2.5 border-y border-slate-100 py-4 font-sans text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>
                Base Price (${trek.pricePerPerson.toLocaleString()} ×{" "}
                {travelers})
              </dt>
              <dd className="font-semibold text-primary">
                ${baseSubtotal.toLocaleString()}
              </dd>
            </div>

            {hotelTotal > 0 && (
              <div className="flex justify-between text-slate-600">
                <dt>Hotel Upgrade (× {travelers})</dt>
                <dd className="font-semibold text-primary">
                  +${hotelTotal.toLocaleString()}
                </dd>
              </div>
            )}

            {addonsTotal > 0 && (
              <div className="flex justify-between text-slate-600">
                <dt>Optional Add-ons (× {travelers})</dt>
                <dd className="font-semibold text-primary">
                  +${addonsTotal.toLocaleString()}
                </dd>
              </div>
            )}

            {groupDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Group Discount (5%)</dt>
                <dd className="font-semibold">
                  -${groupDiscount.toLocaleString()}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Estimate
            </span>
            <span className="font-oswald text-3xl font-bold text-primary">
              ${grandTotal.toLocaleString()}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between bg-slate-50 px-3 py-2 font-sans text-xs">
            <span className="text-slate-600">Due Today</span>
            <span className="font-semibold text-primary">
              ${dueToday.toLocaleString()}
            </span>
          </div>
        </div>

        {/* What's Included */}
        <div className="border border-slate-200/90 bg-white p-6 shadow-xs">
          <h3 className="font-oswald text-lg font-bold uppercase tracking-tight text-primary">
            What&apos;s Included
          </h3>
          <ul className="mt-3.5 space-y-2.5 font-sans text-xs text-slate-600">
            {INCLUDED_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500/70"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Support & Guarantee */}
        {/* <div className="border border-slate-200/90 bg-primary p-6 text-white shadow-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              aria-hidden="true"
              className="h-5 w-5 text-slate-500/70"
            />
            <h3 className="font-oswald text-lg font-bold uppercase tracking-tight">
              Book With Confidence
            </h3>
          </div>
          <p className="mt-2 font-sans text-xs leading-relaxed text-white/85">
            Free date modifications up to 14 days prior.
          </p>
          <div className="mt-4 space-y-2 border-t border-white/15 pt-4 font-sans text-xs">
            <a
              href="tel:+9779800000000"
              className="flex items-center gap-2 text-white/90 "
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5" />
              +977 980-0000000
            </a>
            <a
              href="mailto:info@threediamondadventures.com"
              className="flex items-center gap-2 text-white/90 "
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              info@threediamondadventures.com
            </a>
            <span className="flex items-center gap-2 text-white/75">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
              24/7 Local Expedition Support
            </span>
          </div>
        </div> */}
      </div>
    </aside>
  );
}
