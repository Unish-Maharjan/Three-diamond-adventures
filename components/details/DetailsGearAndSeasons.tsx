import DetailsSectionHeader from "./DetailsSectionHeader";
import { GEAR_CATEGORIES, SEASONS_INFO } from "./everestData";

export default function DetailsGearAndSeasons() {
  return (
    <>
      {/* Gear & Packing Checklist */}
      <section id="gear" className="scroll-mt-24">
        <DetailsSectionHeader eyebrow="" title="Essential Gear & Packing List" />
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
          {GEAR_CATEGORIES.map((category) => (
            <div key={category.title}>
              <span className="border-b border-slate-200 pb-2 font-inter text-base font-semibold text-primary">
                {category.title}
              </span>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-slate-600 marker:text-slate-400">
                {category.items.map((gear) => (
                  <li key={gear}>{gear}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Best Seasons */}
      <section id="seasons" className="scroll-mt-24">
        <DetailsSectionHeader eyebrow="" title="Best Seasons to Trek" />
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {SEASONS_INFO.map((item) => (
            <div
              key={item.season}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <div className="font-sans">
                <span className="text-inter font-semibold text-primary">
                  {item.season}
                </span>
                <p className="mt-1 text-sm text-slate-500">{item.months}</p>
                <p className="text-sm text-slate-500">{item.temp}</p>
              </div>
              <div className="font-sans text-sm leading-relaxed">
                <p className="font-medium text-slate-800">{item.rating}</p>
                <p className="mt-1 text-slate-600">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}