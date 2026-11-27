import { Check, X } from "lucide-react";
import DetailsSectionHeader from "./DetailsSectionHeader";
import { EXCLUDED_ITEMS, INCLUDED_ITEMS } from "./everestData";

export default function DetailsInclusions() {
  return (
    <section id="included" className="scroll-mt-24">
      <DetailsSectionHeader eyebrow="" title="What's Included" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h1 className="font-inter text-xl font-bold uppercase tracking-tight text-primary">
            Included in Package
          </h1>
          <ul className="mt-4 space-y-3">
            {INCLUDED_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-sans text-sm text-slate-700"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
          <h1 className="font-oswald text-xl uppercase tracking-tight text-primary">
            Not Included
          </h1>
          <ul className="mt-4 space-y-3">
            {EXCLUDED_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-sans text-sm text-slate-600"
              >
                <X
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-rose-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
