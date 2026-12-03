import { Check, X } from "lucide-react";
import DetailsSectionHeader from "./DetailsSectionHeader";
import { EXCLUDED_ITEMS, INCLUDED_ITEMS } from "./everestData";

export default function DetailsInclusions() {
  return (
    <section id="included" className="scroll-mt-24">
      <DetailsSectionHeader eyebrow="" title="What's Included" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* ---------- Included ---------- */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="font-oswald text-2xl font-bold uppercase text-primary">
            Included in Package
          </h3>

          <ul className="mt-6 space-y-4">
            {INCLUDED_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-base leading-7 text-slate-700"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-600" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/*  Not Included  */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h3 className="font-oswald text-2xl font-bold uppercase text-primary">
            Not Included
          </h3>

          <ul className="mt-6 space-y-4">
            {EXCLUDED_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-base leading-7 text-slate-700"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100">
                  <X aria-hidden="true" className="h-4 w-4 text-rose-600" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}