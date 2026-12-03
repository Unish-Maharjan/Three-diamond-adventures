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
import { GALLERY_IMAGES, TRIP_FACTS, TRIP_HIGHLIGHTS } from "./everestData";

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

      {/*  Trip Facts  */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {TRIP_FACTS.map((fact, idx) => {
          const Icon = FACT_ICONS[idx % FACT_ICONS.length];

          return (
            <div
              key={fact.label}
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </div>

              {/* Label + Value */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {fact.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-primary">
                  {fact.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/*  Description  */}
      
      <div id="highlights" className="mt-12 space-y-6 text-lg leading-8 text-black">
  <DetailsSectionHeader eyebrow="" title="Welcome to Everest" />

  <p>
    The Everest Base Camp Trek is one of the most iconic Himalayan adventures,
    offering an unforgettable journey into the heart of the Khumbu region.
    Beginning with a scenic flight to Lukla, the trail follows the Dudh Koshi
    River through dramatic mountain valleys, ancient suspension bridges,
    lush rhododendron forests, and traditional Sherpa settlements. With every
    step, the landscape gradually transforms from green hillsides and alpine
    forests into rugged terrain surrounded by towering snow-covered peaks.
    Along the way, you will pass through legendary villages such as Phakding,
    Namche Bazaar, Tengboche, and Dingboche, each offering a glimpse into the
    unique traditions, hospitality, and mountain lifestyle of the Sherpa
    community.
  </p>

  <p>
    Carefully structured over 14 days, this itinerary allows sufficient time
    for acclimatization in important mountain settlements such as Namche
    Bazaar and Dingboche, helping you gradually adjust to the increasing
    altitude. Beyond the physical journey, there are opportunities to explore
    historic Buddhist monasteries, spin prayer wheels, visit traditional
    teahouses, and experience the deep spiritual connection between the local
    communities and the Himalayas. As the trail climbs higher, breathtaking
    views of Ama Dablam, Lhotse, Nuptse, and Mount Everest become an
    increasingly familiar part of the journey.
  </p>

  <p>
    The ultimate highlight awaits at Everest Base Camp (5,364m), where you
    stand beneath the world's highest mountain, surrounded by immense
    glaciers, towering ice formations, and the dramatic Khumbu landscape.
    The adventure continues with an early morning ascent of Kala Patthar
    (5,545m), one of the finest viewpoints in the region, offering remarkable
    panoramic views of Mount Everest as the first sunlight illuminates the
    Himalayan peaks. More than simply reaching a destination, this trek is
    about embracing the challenges of the mountains, discovering the warmth
    of Sherpa hospitality, and experiencing the extraordinary beauty of
    the Himalayas firsthand.
  </p>
</div>

      {/*  Highlights  */}
      <div
        className="mt-12 scroll-mt-24"
      >
        <h3 className="font-oswald text-2xl font-bold uppercase text-primary">
          Trip Highlights
        </h3>

        <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-1">
          {TRIP_HIGHLIGHTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-lg leading-7 text-black"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-primary">
                <Check aria-hidden="true" className="h-4 w-4 text-white" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Photo Gallery */}
      <div className="mt-12">
        <DetailsSectionHeader eyebrow="" title="Photo Gallery" />
        <div className="grid grid-rows-1 gap-6 sm:grid-cols-3">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative aspect-video overflow-hidden bg-slate-100 sm:aspect-square"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 92vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
