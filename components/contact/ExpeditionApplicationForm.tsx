import type { FormEvent } from "react";
import Button from "@/components/ui/Button";
import { EXPEDITIONS, inputClass, labelClass } from "./contactData";
import { PhoneField } from "./ContactFormShared";

export default function ExpeditionApplicationForm({
  onSubmit,
}: {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div className="border-b border-white/20 pb-3">
        <h2 className="font-oswald text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
          Expedition Application
        </h2>
        <p className="mt-0.5 font-sans text-xs text-white/85 sm:text-sm">
          Share your trek selection, target dates, and emergency contact
          details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="exp-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="exp-name"
            type="text"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="exp-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="exp-email"
            type="email"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <PhoneField id="exp-phone" />
        <div>
          <label htmlFor="exp-country" className={labelClass}>
            City & Country *
          </label>
          <input
            id="exp-country"
            type="text"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="exp-trek" className={labelClass}>
            Trek / Expedition *
          </label>
          <select id="exp-trek" required className={inputClass}>
            {EXPEDITIONS.map((trek) => (
              <option key={trek} value={trek}>
                {trek}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="exp-date" className={labelClass}>
            Ideal Start Date *
          </label>
          <input id="exp-date" type="date" required className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="exp-emergency-name" className={labelClass}>
            Emergency Contact Name *
          </label>
          <input
            id="exp-emergency-name"
            type="text"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="exp-emergency-phone" className={labelClass}>
            Emergency Contact Phone *
          </label>
          <input
            id="exp-emergency-phone"
            type="tel"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="exp-notes" className={labelClass}>
          Experience & Dietary Notes
        </label>
        <textarea
          id="exp-notes"
          rows={2}
          className={inputClass}
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          arrow
          className="h-11! px-8! font-semibold!"
        >
          Submit Application
        </Button>
      </div>
    </form>
  );
}
