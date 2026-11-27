import { HelpCircle, User, Users } from "lucide-react";
import {
  DATE_FLEXIBILITY,
  DURATION_OPTIONS,
  GROUP_SIZES,
  TRAVEL_TYPES,
  type TripFormData,
} from "./customizeData";

interface StepProps {
  data: TripFormData;
  onUpdate: (patch: Partial<TripFormData>) => void;
}

const TRAVEL_ICONS: Record<string, typeof User> = {
  Solo: User,
  Group: Users,
  "Not Sure": HelpCircle,
};

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none";

const labelClass =
  "block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600";

export function StepTravelers({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
          Who&apos;s joining the adventure?
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TRAVEL_TYPES.map((item) => {
            const active = data.travelType === item.label;
            const Icon = TRAVEL_ICONS[item.label] ?? User;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onUpdate({ travelType: item.label })}
                className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-8 text-center transition-all ${
                  active
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-slate-200 bg-white hover:border-slate-400/80"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`h-7 w-7 transition-colors ${
                    active ? "text-primary" : "text-slate-400"
                  }`}
                />
                <p className="mt-3 font-oswald text-lg font-bold uppercase tracking-tight text-primary">
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {data.travelType !== "Solo" && (
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
            Number of travelers
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {GROUP_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onUpdate({ groupSize: size })}
                className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors ${
                  data.groupSize === size
                    ? "bg-primary text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400/80"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function StepDates({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
        When would you like to travel?
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trip-start-date" className={labelClass}>
            Preferred Start Date
          </label>
          <input
            id="trip-start-date"
            type="date"
            value={data.startDate}
            onChange={(e) => onUpdate({ startDate: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <p className={labelClass}>Date Flexibility</p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {DATE_FLEXIBILITY.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onUpdate({ flexibility: opt })}
                className={`rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-colors ${
                  data.flexibility === opt
                    ? "bg-primary text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400/80"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className={labelClass}>Preferred Trip Duration</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {DURATION_OPTIONS.map((dur) => (
            <button
              key={dur}
              type="button"
              onClick={() => onUpdate({ duration: dur })}
              className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors ${
                data.duration === dur
                  ? "bg-primary text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400/80"
              }`}
            >
              {dur}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
