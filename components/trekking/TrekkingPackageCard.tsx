import Image from "next/image";
import Link from "next/link";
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
  const stats = [
    { label: "Duration", value: trek.duration },
    { label: "Altitude", value: trek.elevation },
  ];

  return (
    <article className="group/card relative flex h-full flex-col border border-slate-200/80 bg-white transition-colors duration-500 hover:border-slate-300 motion-reduce:transition-none">
      {/* Whole-card link */}
      <Link
        href={trek.href}
        aria-label={`View ${trek.title}`}
        className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
      />

      {/* Image with title overlay */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
        <Image
          src={trek.image}
          alt={trek.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-1000 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-white/80">
            {trek.location}
          </p>
          <h3 className="mt-2 line-clamp-2 text-balance font-oswald text-3xl font-medium uppercase leading-tight tracking-wide text-white">
            {trek.title}
          </h3>
        </div>
      </div>

      {/* Stats + single action */}
      <div className="flex flex-1 flex-wrap items-center justify-between gap-4 px-6 py-5">
        <dl className="flex min-w-0 divide-x divide-slate-200">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
              <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                {stat.label}
              </dt>
              <dd className="mt-1 whitespace-nowrap font-sans text-sm font-semibold text-primary">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Sits above the card link so it stays clickable */}
        <div className="relative z-20">
          <Button
            href={`/trekking/${trek.id}`}
            variant="primary"
            arrow
            className="h-11! px-5! font-semibold!"
          >
            View Itinerary
          </Button>
        </div>
      </div>
    </article>
  );
}