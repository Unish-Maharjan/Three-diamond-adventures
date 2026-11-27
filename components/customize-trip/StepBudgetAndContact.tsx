import { BUDGET_TIERS, type TripFormData } from "./customizeData";

interface StepProps {
  data: TripFormData;
  onUpdate: (patch: Partial<TripFormData>) => void;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-sans text-sm text-primary focus:border-[#C6A76B] focus:outline-none";

const labelClass =
  "block font-sans text-xs font-semibold uppercase tracking-wider text-slate-600";

export function StepBudget({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
        Estimated budget per person (USD)
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {BUDGET_TIERS.map((item) => {
          const active = data.budget === item.range;
          return (
            <button
              key={item.range}
              type="button"
              onClick={() => onUpdate({ budget: item.range })}
              className={`rounded-xl border p-4 text-left transition-all ${
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-slate-200 hover:border-slate-400/70"
              }`}
            >
              <span className="font-sans text-[11px] font-semibold uppercase tracking-wider
               text-slate-700/60">
                {item.tier}
              </span>
              <p className="mt-0.5 font-oswald text-xl font-bold text-primary">
                {item.range}
              </p>
              <p className="mt-1 font-sans text-xs text-slate-600">
                {item.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StepContact({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
        Where should we send your custom itinerary?
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cust-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="cust-name"
            type="text"
            required
            value={data.fullName}
            onChange={(e) => onUpdate({ fullName: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cust-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="cust-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cust-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="cust-phone"
            type="tel"
            value={data.phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cust-country" className={labelClass}>
            Country
          </label>
          <input
            id="cust-country"
            type="text"
            value={data.country}
            onChange={(e) => onUpdate({ country: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="cust-notes" className={labelClass}>
          Additional Requests or Pace Notes
        </label>
        <textarea
          id="cust-notes"
          rows={3}
          value={data.notes}
          onChange={(e) => onUpdate({ notes: e.target.value })}
          className={inputClass}
        />
      </div>
    </div>
  );
}
