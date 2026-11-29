import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBed, faCalendarDays, faCircleCheck, faClock, faCreditCard, faEarthAsia,
  faEnvelope, faHandHoldingDollar, faHotel, faKitMedical, faMinus,
  faMoneyBillWave, faPassport, faPhone, faPlus, faRoute, faUser, faUserLock,
  faTag, faUsers, type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import { BOOKING_ADDONS, BOOKING_TREKS, HOTEL_TIERS } from "./bookingData";

const MAX_TRAVELERS = 16;

const inputClass =
  "w-full rounded border border-slate-300 bg-white py-3 pr-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 user-invalid:border-red-500";
const labelClass = "mb-2 block text-sm font-semibold text-slate-800";
const cardClass =
  "relative flex cursor-pointer items-center gap-3 rounded border border-slate-200 bg-white p-4 transition-colors hover:border-slate-400 has-checked:border-primary has-checked:bg-primary/5 has-focus-visible:ring-2 has-focus-visible:ring-primary";
const stepperClass =
  "flex size-10 cursor-pointer items-center justify-center rounded border border-slate-300 bg-white text-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40";

export interface BookingFormProps {
  selectedSlug: string;
  onChangeSlug: (slug: string) => void;
  tripType: "group" | "private";
  onChangeTripType: (type: "group" | "private") => void;
  departureDate: string;
  onChangeDepartureDate: (date: string) => void;
  travelers: number;
  onChangeTravelers: (count: number) => void;
  fullName: string;
  onChangeFullName: (val: string) => void;
  email: string;
  onChangeEmail: (val: string) => void;
  phone: string;
  onChangePhone: (val: string) => void;
  country: string;
  onChangeCountry: (val: string) => void;
  passportNumber: string;
  onChangePassportNumber: (val: string) => void;
  emergencyContact: string;
  onChangeEmergencyContact: (val: string) => void;
  hotelTier: string;
  onChangeHotelTier: (id: string) => void;
  selectedAddons: string[];
  onToggleAddon: (id: string) => void;
  specialNotes: string;
  onChangeSpecialNotes: (val: string) => void;
  paymentMode: "deposit" | "full" | "reserve";
  onChangePaymentMode: (mode: "deposit" | "full" | "reserve") => void;
  acceptedTerms: boolean;
  onChangeAcceptedTerms: (accepted: boolean) => void;
  grandTotal: number;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

/* ---------- Small reusable parts ---------- */

function Icon({ icon, className = "" }: { icon: IconDefinition; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 ${className}`}>
      <FontAwesomeIcon icon={icon} />
    </span>
  );
}

function InputIcon({ icon }: { icon: IconDefinition }) {
  return <Icon icon={icon} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />;
}

function Section({ step, icon, title, children }: { step: number; icon: IconDefinition; title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-8">
      <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-5">
        <Icon icon={icon} className="size-11 items-center justify-center rounded-full bg-primary/10 text-lg text-primary" />
        <div>
          <p className="text-xs font-medium text-slate-500">Step {step} of 4</p>
          <h2 className="font-oswald text-xl font-bold uppercase text-primary sm:text-2xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon: IconDefinition;
  hint?: string;
};

function Field({ label, icon, hint, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={input.id} className={labelClass}>
        {label} {input.required && <span aria-hidden="true" className="text-red-600">*</span>}
      </label>
      <div className="relative">
        <InputIcon icon={icon} />
        <input {...input} aria-describedby={hint ? `${input.id}-hint` : undefined} className={inputClass} />
      </div>
      {hint && <p id={`${input.id}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

type ChoiceProps = {
  name: string;
  checked: boolean;
  onSelect: () => void;
  icon: IconDefinition;
  title: string;
  detail: string;
};

function Choice({ name, checked, onSelect, icon, title, detail }: ChoiceProps) {
  return (
    <label className={cardClass}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      <Icon icon={icon} className="text-lg text-primary" />
      <span className="flex-1">
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        <span className="block text-xs text-slate-600">{detail}</span>
      </span>
      <Icon icon={faCircleCheck} className={`text-primary ${checked ? "" : "invisible"}`} />
    </label>
  );
}

/* ---------- Form ---------- */

export default function BookingForm({
  selectedSlug, onChangeSlug, tripType, onChangeTripType,
  departureDate, onChangeDepartureDate, travelers, onChangeTravelers,
  fullName, onChangeFullName, email, onChangeEmail,
  phone, onChangePhone, country, onChangeCountry,
  passportNumber, onChangePassportNumber, emergencyContact, onChangeEmergencyContact,
  hotelTier, onChangeHotelTier, selectedAddons, onToggleAddon,
  specialNotes, onChangeSpecialNotes, paymentMode, onChangePaymentMode,
  acceptedTerms, onChangeAcceptedTerms, grandTotal, onSubmit,
}: BookingFormProps) {
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

  const tripTypes = [
    { id: "group", title: "Group Joining", detail: "Trek with others", icon: faUsers },
    { id: "private", title: "Private Trek", detail: "Just your party", icon: faUserLock },
  ] as const;

  const payments = [
    { id: "deposit", title: "20% Deposit", detail: `$${Math.round(grandTotal * 0.2).toLocaleString()} due to confirm`, icon: faHandHoldingDollar },
    { id: "full", title: "Full Payment", detail: `$${grandTotal.toLocaleString()} total`, icon: faMoneyBillWave },
    { id: "reserve", title: "Reserve & Pay Later", detail: "$0 due now, hold seat", icon: faClock },
  ] as const;

  return (
    <form onSubmit={onSubmit} className="space-y-6 lg:col-span-8">
      {/* <p className="text-sm text-slate-600">
        Fields marked <span className="text-red-600">*</span> are required.
      </p> */}

      <Section step={1} icon={faRoute} title="Trip & Departure Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="booking-trek" className={labelClass}>
              Trekking Package <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <div className="relative">
              <InputIcon icon={faRoute} />
              <select id="booking-trek" required value={selectedSlug} onChange={(e) => onChangeSlug(e.target.value)} className={inputClass}>
                {BOOKING_TREKS.map((trek) => (
                  <option key={trek.slug} value={trek.slug}>
                    {`${trek.title} — ${trek.duration} ($${trek.pricePerPerson.toLocaleString()}/person)`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={labelClass}>Trip Preference</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {tripTypes.map(({ id, ...option }) => (
                <Choice key={id} {...option} name="tripType" checked={tripType === id} onSelect={() => onChangeTripType(id)} />
              ))}
            </div>
          </fieldset>

          <Field
            id="booking-date" label="Preferred Departure Date" icon={faCalendarDays} type="date" required min={today}
            value={departureDate} onChange={(e) => onChangeDepartureDate(e.target.value)}
          />

          <div>
            <span id="travelers-label" className={labelClass}>Number of Travelers</span>
            <div role="group" aria-labelledby="travelers-label" className="flex items-center justify-between rounded border border-slate-300 p-0.5">
              <button type="button" aria-label="Decrease travelers" disabled={travelers <= 1} onClick={() => onChangeTravelers(travelers - 1)} className={stepperClass}>
                <Icon icon={faMinus} />
              </button>
              <output aria-live="polite" className="flex items-center gap-2 font-oswald text-lg font-bold text-primary">
                <Icon icon={faUsers} className="text-sm text-slate-400" />
                {travelers}
              </output>
              <button type="button" aria-label="Increase travelers" disabled={travelers >= MAX_TRAVELERS} onClick={() => onChangeTravelers(travelers + 1)} className={stepperClass}>
                <Icon icon={faPlus} />
              </button>
            </div>
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${travelers >= 4 ? "font-semibold text-emerald-700" : "text-slate-500"}`}>
              <Icon icon={travelers >= 4 ? faCircleCheck : faTag} />
              {travelers >= 4 ? "5% group discount applies" : "5% group discount for 4 or more"}
            </p>
          </div>
        </div>
      </Section>

      <Section step={2} icon={faUser} title="Lead Traveler Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="lead-name" label="Full Name" icon={faUser} required autoComplete="name"
            placeholder="e.g. Alex Carter" hint="Exactly as shown on your passport"
            value={fullName} onChange={(e) => onChangeFullName(e.target.value)}
          />
          <Field
            id="lead-email" label="Email Address" icon={faEnvelope} type="email" required autoComplete="email"
            placeholder="you@example.com" value={email} onChange={(e) => onChangeEmail(e.target.value)}
          />
          <Field
            id="lead-phone" label="Phone / WhatsApp" icon={faPhone} type="tel" required autoComplete="tel"
            placeholder="+1 555 234 5678" hint="Include your country code"
            value={phone} onChange={(e) => onChangePhone(e.target.value)}
          />
          <Field
            id="lead-country" label="Nationality / Country" icon={faEarthAsia} required autoComplete="country-name"
            placeholder="e.g. United States" value={country} onChange={(e) => onChangeCountry(e.target.value)}
          />
          <Field
            id="lead-passport" label="Passport Number" icon={faPassport}
            hint="Optional now, required later for permits"
            value={passportNumber} onChange={(e) => onChangePassportNumber(e.target.value)}
          />
          <Field
            id="lead-emergency" label="Emergency Contact" icon={faKitMedical}
            placeholder="Name and phone number" hint="Optional"
            value={emergencyContact} onChange={(e) => onChangeEmergencyContact(e.target.value)}
          />
        </div>
      </Section>

      <Section step={3} icon={faHotel} title="Accommodation & Add-ons">
        <div className="space-y-6">
          <fieldset>
            <legend className={labelClass}>Kathmandu Hotel Standard</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {HOTEL_TIERS.map((tier) => (
                <Choice
                  key={tier.id} name="hotelTier" icon={faBed} title={tier.label}
                  detail={tier.extra === 0 ? "Included" : `+$${tier.extra} / person`}
                  checked={hotelTier === tier.id} onSelect={() => onChangeHotelTier(tier.id)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={labelClass}>Optional Extras</legend>
            <div className="space-y-3">
              {BOOKING_ADDONS.map((addon) => (
                <label key={addon.id} className={cardClass}>
                  <input type="checkbox" checked={selectedAddons.includes(addon.id)} onChange={() => onToggleAddon(addon.id)} className="size-5 shrink-0 accent-primary" />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-slate-900">{addon.label}</span>
                    <span className="block text-xs text-slate-600">{addon.description}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-primary">
                    {addon.price === 0 ? "Free Quote" : `+$${addon.price}/person`}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="booking-notes" className={labelClass}>Dietary Requirements, Medical Notes or Custom Requests</label>
            <textarea
              id="booking-notes" rows={4} value={specialNotes} onChange={(e) => onChangeSpecialNotes(e.target.value)}
              placeholder="Vegetarian meals, extra acclimatization days, gear rental..."
              className={`${inputClass} pl-3.5!`}
            />
          </div>
        </div>
      </Section>

      <Section step={4} icon={faCreditCard} title="Payment Preference">
        <fieldset>
          <legend className="sr-only">Payment preference</legend>
          <div className="grid gap-3 md:grid-cols-3">
            {payments.map(({ id, ...option }) => (
              <Choice key={id} {...option} name="paymentMode" checked={paymentMode === id} onSelect={() => onChangePaymentMode(id)} />
            ))}
          </div>
        </fieldset>

        <label className="my-6 flex cursor-pointer items-start gap-3 text-sm text-slate-700">
          <input type="checkbox" required checked={acceptedTerms} onChange={(e) => onChangeAcceptedTerms(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-primary" />
          <span>
            I agree to the Three Diamond Adventures booking terms, flexible date-change policy, and permit regulations.{" "}
            <span aria-hidden="true" className="text-red-600">*</span>
          </span>
        </label>

        <Button type="submit" variant="primary" size="lg" fullWidth arrow className="font-semibold!">
          Confirm Booking Request
        </Button>
      </Section>
    </form>
  );
}