import Image from "next/image";
import { Calendar, Compass, Mountain, Phone, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";

interface DetailsSidebarProps {
  onOpenInquiry: () => void;
  onOpenMap: () => void;
}

export default function DetailsSidebar({
  onOpenInquiry,
  onOpenMap,
}: DetailsSidebarProps) {
  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 space-y-6">
        {/* Trip Summary & Booking Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
                Trip Summary
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-oswald text-3xl font-bold text-primary">
                  $1,450
                </span>
                <span className="font-sans text-xs text-slate-500">
                  / person
                </span>
              </div>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 font-sans text-[11px] font-semibold text-primary">
              14 Days
            </span>
          </div>

          <ul className="mt-4 space-y-2.5 font-sans text-sm text-slate-600">
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Mountain aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
                Max Altitude
              </span>
              <span className="font-semibold text-primary">5,545m</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
                Departures
              </span>
              <span className="font-semibold text-primary">
                Daily (Private / Group)
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-4 w-4 text-[#C6A76B]"
                />
                Permits & Flights
              </span>
              <span className="font-semibold text-primary">Included</span>
            </li>
          </ul>

          <div className="mt-6 space-y-3">
            <Button
              type="button"
              variant="primary"
              fullWidth
              onClick={onOpenInquiry}
              className="h-11! font-semibold!"
            >
              Book Now
            </Button>
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={onOpenInquiry}
              className="h-11! font-semibold!"
            >
              Inquire Now
            </Button>
          </div>

          <p className="mt-4 text-center font-sans text-xs text-slate-500">
            Group discounts available for 4+ trekkers. Flexible date changes.
          </p>
        </div>

        {/* Route Map Preview Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h1 className="font-oswald text-lg font-bold uppercase tracking-tight text-primary">
              Route Map Overview
            </h1>
            <Compass aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
          </div>
          <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
            <Image
              src="/home/product/product-3.jpg"
              alt="Everest Base Camp trekking route panorama"
              fill
              sizes="(min-width: 1024px) 28vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/35" />
            <button
              type="button"
              onClick={onOpenMap}
              className="absolute inset-0 flex items-center justify-center font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary/20"
            >
              <span className="rounded-full bg-white/95 px-4 py-2 text-primary shadow-sm">
                View Route Map
              </span>
            </button>
          </div>
        </div>

        {/* Speak to a Package Expert */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-white">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] 
          text-black/50">
            Tailored Support
          </span>
          <h1 className="mt-1 font-oswald text-primary text-xl font-bold uppercase tracking-tight">
            Speak to a Trek Expert
          </h1>
          <p className="mt-2 font-sans text-sm leading-relaxed text-black/80">
            Questions about Lukla flights, private departures, or custom
            acclimatization days? Our Kathmandu Sherpa team is ready to help.
          </p>
          <a
            href="tel:+9779860107268"
            className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold 
            text-black/50 hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span>+977 986-0107268</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
