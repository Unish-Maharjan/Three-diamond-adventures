import Image from "next/image";
import Link from "next/link";
import { Clock, Compass, MapPin, Mountain } from "lucide-react";
import Button from "@/components/ui/Button";

export interface TrekkingPackage {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  elevation: string;
  duration: string;
  attractions: string[];
  href: string;
}

interface TrekkingPackageCardProps {
  trek: TrekkingPackage;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
}

export default function TrekkingPackageCard({
  trek,
}: TrekkingPackageCardProps) {
  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white p-5 transition-colors duration-300 hover:border-slate-400/80">
      {/* 4:3 Image + Location Badge */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-slate-900">
        <Link
          href={trek.href}
          aria-label={`View ${trek.title}`}
          className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
        />
        <Image
          src={trek.image}
          alt={trek.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />

        {/* Top-left location badge */}
        <span className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 font-sans text-[11px] font-medium text-primary backdrop-blur-xs">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
          <span>{trek.location}</span>
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-oswald text-2xl font-bold uppercase leading-snug tracking-tight text-primary">
          <Link
            href={trek.href}
            className="transition-colors hover:text-[#C6A76B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B]"
          >
            {trek.title}
          </Link>
        </h3>

        {/* Elevation & Duration Two-Column Metadata */}
        <dl className="mt-4 grid grid-cols-2 divide-x divide-slate-200 border-y border-slate-100 py-3">
          <div className="flex min-w-0 flex-col gap-1 pr-3">
            <dt className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <Mountain
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#C6A76B]"
              />
              <span>Elevation</span>
            </dt>
            <dd className="truncate font-sans text-sm font-semibold text-primary">
              {trek.elevation}
            </dd>
          </div>
          <div className="flex min-w-0 flex-col gap-1 pl-4">
            <dt className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <Clock
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#C6A76B]"
              />
              <span>Duration</span>
            </dt>
            <dd className="truncate font-sans text-sm font-semibold text-primary">
              {trek.duration}
            </dd>
          </div>
        </dl>

        {/* Major Attractions */}
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <Compass aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A76B]" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Major Attractions
            </span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-primary/10 px-1.5 font-sans text-[10px] font-bold text-primary">
              {trek.attractions.length}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {trek.attractions.map((attraction) => (
              <span
                key={attraction}
                className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 font-sans text-xs font-medium text-slate-700"
              >
                {attraction}
              </span>
            ))}
          </div>
        </div>

        {/* Card Actions */}
        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-6 sm:grid-cols-2 sm:gap-3">
          <Button
            href={`/trekking/${trek.id}`}
            variant="secondary"
            fullWidth
            className="h-11! min-w-0 px-3! font-semibold!"
          >
            View Itinerary
          </Button>
          <Button
            href={`/trekking/${trek.id}`}
            variant="primary"
            fullWidth
            arrow
            className="h-11! min-w-0 px-3! font-semibold!"
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}
