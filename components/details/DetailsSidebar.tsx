import Image from "next/image";
import { ArrowUpRight, Calendar, Mountain, ShieldCheck } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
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
      <div className="divide-y divide-slate-200/80 border border-slate-200/80 bg-white shadow-xs lg:sticky lg:top-16">
        {/* 1. Trip Summary & Actions */}
        <div className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
                Trip Summary
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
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

          <ul className="mt-3 space-y-2 font-sans text-xs text-slate-600 sm:text-sm">
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Mountain aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Max Altitude
              </span>
              <span className="font-semibold text-primary">5,545m</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Departures
              </span>
              <span className="font-semibold text-primary">
                Daily (Private / Group)
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
                Permits &amp; Flights
              </span>
              <span className="font-semibold text-primary">Included</span>
            </li>
          </ul>

          <div className="mt-4 space-y-2">
            <Button
              href="/booking/everest-base-camp"
              variant="primary"
              fullWidth
              className="h-10! font-semibold!"
            >
              Book Now
            </Button>
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={onOpenInquiry}
              className="h-10! font-semibold!"
            >
              Inquire Now
            </Button>
          </div>
        </div>

        {/* 3. Route Map */}
        <div className="p-4 sm:p-5">
          <span className="mb-2 block font-sans text-xs text-slate-500">
            Route map:
          </span>
          <button
            type="button"
            onClick={onOpenMap}
            aria-label="View Everest Base Camp route map"
            className="group relative block h-36 w-full overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src="/home/product/product-3.webp"
              alt="Everest Base Camp route map preview"
              fill
              sizes="(min-width: 1024px) 28vw, 92vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/30 transition-colors group-hover:bg-primary/20" />
            <span className="relative z-10 inline-flex h-full w-full items-center justify-center">
              <span className=" bg-white/95 px-4 py-1.5 font-sans text-xs
               font-semibold uppercase tracking-wider text-primary shadow-sm">
                View Map
              </span>
            </span>
          </button>
        </div>

        {/* 4. Talk to Guide on WhatsApp */}
        <a
          href="https://wa.me/9779865539323"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0">
              <Image
                src="/team/man.jpg"
                alt="Naren Dai"
                fill
                sizes="44px"
                className="rounded-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -bottom-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="h-2.5 w-2.5" />
              </span>
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-primary">
                Talk to Expert
              </p>
              <p className="font-sans text-xs text-slate-500">
                Three Diamond · on WhatsApp
              </p>
            </div>
          </div>

          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </a>
      </div>
    </aside>
  );
}
