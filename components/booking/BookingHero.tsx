import Image from "next/image";
import Link from "next/link";
import { Clock, Compass, MapPin, Mountain } from "lucide-react";
import type { BookingTrek } from "./bookingData";

export default function BookingHero({ trek }: { trek: BookingTrek }) {
  return (
    <section className="relative flex min-h-[340px] items-end overflow-hidden bg-primary pt-28 pb-12 text-white sm:min-h-[380px] sm:pb-14">
      <Image
        src={trek.image}
        alt={trek.title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-slate-950/65 via-slate-950/55 to-slate-950/85"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-white/75"
        >
          <Link href="/" className="hover:text-slate-500/70">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/trekking" className="hover:text-slate-500/70">
            Trekking
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-500/70">Book Now</span>
        </nav>

        <h1 className="font-oswald text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Book {trek.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-white/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="h-4 w-4 text-slate-500/70" />
            {trek.region}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="h-4 w-4 text-slate-500/70" />
            {trek.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mountain aria-hidden="true" className="h-4 w-4 text-slate-500/70" />
            {trek.maxAltitude}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Compass aria-hidden="true" className="h-4 w-4 text-slate-500/70" />
            {trek.difficulty}
          </span>
        </div>
      </div>
    </section>
  );
}
