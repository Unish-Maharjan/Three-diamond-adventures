import Image from "next/image";
import Link from "next/link";
import { Clock, TrendingUp } from "lucide-react";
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
}: TrekCardProps) {
  const stats = [
    { icon: TrendingUp, label: "Elevation", value: elevation },
    { icon: Clock, label: "Duration", value: String(duration) },
  ];

  return (
    <article className="group/card flex h-full flex-col overflow-hidden border border-slate-200 bg-white transition-colors hover:border-slate-400/80">
      <Link
        href={href}
        className="relative block aspect-[1.15] w-full shrink-0 overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
      >
        <Image
          src={image}
          alt={imageAlt ?? title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out
           group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* {description && (
          <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-slate-600">
            {description}
          </p>
        )} */}

        <h1 className="mt-1.5 line-clamp-1 font-oswald text-lg font-bold uppercase leading-tight tracking-tight text-primary">
          <Link
            href={href}
            className="transition-colors hover:text-[#C6A76B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
          >
            {title}
          </Link>
        </h1>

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
