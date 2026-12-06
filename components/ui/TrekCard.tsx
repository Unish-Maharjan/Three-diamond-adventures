import Image from "next/image";
import Link from "next/link";
import { Clock, Star, TrendingUp } from "lucide-react";
import Button from "@/components/ui/Button";

export interface TrekCardProps {
  title: string;
  description?: string;
  image: string;
  elevation: string;
  duration: string | number;
  href: string;
  bookHref?: string;
  imageAlt?: string;
  bookingOpen?: boolean;
  rating?: string | number;
  reviews?: number;
}

export default function TrekCard({
  title,
  description,
  image,
  elevation,
  duration,
  href,
  bookHref = "/booking",
  imageAlt,
  bookingOpen = false,
  rating = "5.0",
  reviews,
}: TrekCardProps) {
  const stats = [
    { icon: TrendingUp, label: "Elevation", value: elevation },
    { icon: Clock, label: "Duration", value: String(duration) },
  ];

  return (
    <article className="group/card flex h-full flex-col border border-slate-200 bg-white transition-colors hover:border-slate-400/80">
      {/* Image wrapper: no overflow-hidden so the ribbon can wrap around the card */}
      <div className="relative w-full shrink-0">
        <Link
          href={href}
          className="relative z-10 block aspect-[1.15] w-full overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
        >
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
          />
        </Link>

        {bookingOpen && (
          <>
            {/* Folded tails tucked behind the card edges */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-2 left-[94px] z-0 h-2 w-4 bg-[#8f6800] [clip-path:polygon(8px_0,0_100%,100%_100%)]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute top-[94px] -left-2 z-0 h-4 w-2 bg-[#8f6800] [clip-path:polygon(0_8px,100%_0,100%_100%)]"
            />

            {/* Diagonal ribbon wrapping over the top-left corner */}
            <div className="pointer-events-none absolute -top-2 -left-2 z-20 size-[140px] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-0 bg-[#fcbf00] [clip-path:polygon(70px_0,110px_0,0_110px,0_70px)]">
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/25"
                />
              </div>

              <span className="absolute top-[45px] left-[45px] flex h-7 w-[140px] -translate-x-1/2 -translate-y-1/2 -rotate-45 items-center justify-center font-sans text-[11px] font-semibold tracking-wide text-primary sm:text-xs">
                Booking Open
              </span>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* {description && (
          <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-slate-600">
            {description}
          </p>
        )} */}

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <h3 className="min-w-0 truncate font-oswald text-lg font-bold uppercase leading-tight tracking-tight text-primary">
            <Link
              href={href}
              className="transition-colors hover:text-[#C6A76B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
            >
              {title}
            </Link>
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-primary">
            <Star aria-hidden="true" className="h-3.5 w-3.5 fill-[#fdbe01] text-[#fdbe01]" />
            <span>{rating}</span>
            {reviews !== undefined && (
              <span className="font-normal text-slate-500">({reviews})</span>
            )}
          </span>
        </div>

        <dl className="mt-3.5 grid grid-cols-2 divide-x divide-slate-200 border-y border-slate-200 py-2.5 text-center">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center">
              <dt className="inline-flex items-center gap-1.5 font-sans text-xs font-normal text-slate-500">
                <Icon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-slate-500"
                />
                <span>{label}</span>
              </dt>
              <dd className="mt-1 font-sans text-sm font-semibold text-slate-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-3.5">
          <Button
            href={href}
            variant="primary-inverse"
            size="sm"
            className="h-10! w-full border-primary whitespace-nowrap px-2!"
          >
            View Details
          </Button>
          <Button
            href={bookHref}
            variant="primary"
            size="sm"
            arrow
            className="h-10! w-full whitespace-nowrap px-2!"
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}
