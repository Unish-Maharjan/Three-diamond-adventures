import Image from "next/image";
import {
  Check,
  Clock,
  Compass,
  MapPin,
  Mountain,
  ShieldCheck,
  Sun,
  Users,
  Utensils,
} from "lucide-react";
import DetailsSectionHeader from "./DetailsSectionHeader";
import {
  GALLERY_IMAGES,
  TRIP_FACTS,
  TRIP_HIGHLIGHTS,
} from "./everestData";

const FACT_ICONS = [
  Clock,
  Mountain,
  Compass,
  Users,
  ShieldCheck,
  Utensils,
  Sun,
  MapPin,
];

export default function DetailsOverview() {
  return (
    <section id="overview" className="scroll-mt-24">
      <DetailsSectionHeader eyebrow="" title="Trip Overview" />

      {/* Trip Facts Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {TRIP_FACTS.map((fact, idx) => {
          const Icon = FACT_ICONS[idx % FACT_ICONS.length];
          return (
            <div
              key={fact.label}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-slate-400/80"
            >
              <Icon aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              <p className="mt-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {fact.label}
              </p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-primary">
                {fact.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 space-y-4 font-sans text-base leading-relaxed text-slate-600">
        <p>
          The Everest Base Camp Trek is the quintessential Himalayan journey,
          winding along the Dudh Koshi river through suspension bridges,
          rhododendron forests, and legendary Sherpa villages deep into
          Sagarmatha National Park.
        </p>
        <p>
          Designed with generous acclimatization in Namche Bazaar and Dingboche,
          this 14-day itinerary lets you absorb Sherpa monastery heritage before
          stepping onto the glacial moraine of Everest Base Camp (5,364m) and
          ascending Kala Patthar (5,545m) for sunrise over the world&apos;s
          highest peak.
        </p>
      </div>

      {/* Highlights */}
      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
        <h3 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
          Trip Highlights
        </h3>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TRIP_HIGHLIGHTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-slate-700"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check aria-hidden="true" className="h-3 w-3 text-[#C6A76B]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Photo Strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.src}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 92vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
