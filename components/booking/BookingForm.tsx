import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import Button from "@/components/ui/Button";
import { BOOKING_ADDONS, BOOKING_TREKS, HOTEL_TIERS } from "./bookingData";

/* ---------- Settings (edit these) ---------- */

const MAX_TRAVELERS = 16;
const GROUP_SIZE = 4; // travelers needed for the discount
const GROUP_DISCOUNT = "5%"; // label only
const DEPOSIT_PERCENT = 20;

/* ---------- Styles ---------- */

const inputClass =
  "w-full border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary user-invalid:border-red-500";
const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600";
const stepperClass =
  "size-11 cursor-pointer text-xl text-primary hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-30";

/* ---------- Types ---------- */

type TripType = "group" | "private";
type PaymentMode = "deposit" | "full" | "reserve";

export interface BookingFormProps {
  selectedSlug: string;
  onChangeSlug: (slug: string) => void;
  tripType: TripType;
  onChangeTripType: (type: TripType) => void;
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
  paymentMode: PaymentMode;
  onChangePaymentMode: (mode: PaymentMode) => void;
  acceptedTerms: boolean;
  onChangeAcceptedTerms: (accepted: boolean) => void;
  grandTotal: number;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

/* ---------- Building blocks ---------- */

function Section({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <section className="space-y-6 p-6 sm:p-10">
      <h2 className="flex items-baseline gap-3 font-oswald text-xl font-semibold uppercase tracking-wide text-primary">
        {/* <span className="text-sm text-[#C6A76B]">0{step}</span> */}
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {optional && <span className="font-normal normal-case text-slate-400"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Options({ legend, className = "sm:grid-cols-2", children }: { legend: string; className?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className={`grid gap-3 ${className}`}>{children}</div>
    </fieldset>
  );
}

type OptionProps = InputHTMLAttributes<HTMLInputElement> & {
  title: string;
  detail: string;
  price?: string;
};

// A selectable card. Use type="radio" or type="checkbox".
function Option({ title, detail, price, ...input }: OptionProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 border border-slate-200 p-4 transition-colors hover:border-slate-400 has-checked:border-primary has-checked:bg-primary/5">
      <input {...input} className="size-4 shrink-0 accent-primary" />
      <span className="flex-1">
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        <span className="block text-xs text-slate-500">{detail}</span>
      </span>
      {price && <span className="text-sm font-semibold text-primary">{price}</span>}
    </label>
  );
}

/* ---------- Form ---------- */

export default function BookingForm(props: BookingFormProps) {
  const { travelers, grandTotal } = props;
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
  const money = (amount: number) => `$${amount.toLocaleString()}`;

  const tripTypes = [
    { id: "group", title: "Group", detail: "Join other trekkers" },
    { id: "private", title: "Private", detail: "Only your party" },
  ] as const;

  const travelerFields = [
    { label: "Full name", value: props.fullName, set: props.onChangeFullName, autoComplete: "name", placeholder: "As shown on passport" },
    { label: "Email", value: props.email, set: props.onChangeEmail, autoComplete: "email", type: "email", placeholder: "you@example.com" },
    { label: "Phone / WhatsApp", value: props.phone, set: props.onChangePhone, autoComplete: "tel", type: "tel", placeholder: "+1 555 234 5678" },
    { label: "Country", value: props.country, set: props.onChangeCountry, autoComplete: "country-name", placeholder: "Your nationality" },
    { label: "Passport number", value: props.passportNumber, set: props.onChangePassportNumber, placeholder: "Needed later for permits", optional: true },
    { label: "Emergency contact", value: props.emergencyContact, set: props.onChangeEmergencyContact, placeholder: "Name and phone", optional: true },
  ];

  const payments = [
    { id: "deposit", title: `${DEPOSIT_PERCENT}% deposit`, detail: `${money(Math.round((grandTotal * DEPOSIT_PERCENT) / 100))} to confirm` },
    { id: "full", title: "Pay in full", detail: `${money(grandTotal)} total` },
    { id: "reserve", title: "Pay later", detail: "$0 now, seat held" },
  ] as const;

  return (
    <form onSubmit={props.onSubmit} className="divide-y divide-slate-200 border border-slate-200 bg-white lg:col-span-8">
      <Section step={1} title="Your trip">
        <Field label="Trek">
          <select required value={props.selectedSlug} onChange={(e) => props.onChangeSlug(e.target.value)} className={inputClass}>
            {BOOKING_TREKS.map((trek) => (
              <option key={trek.slug} value={trek.slug}>
                {`${trek.title} · ${trek.duration} · ${money(trek.pricePerPerson)}/person`}
              </option>
            ))}
          </select>
        </Field>

        <Options legend="Trip type">
          {tripTypes.map(({ id, ...option }) => (
            <Option key={id} {...option} type="radio" name="tripType" checked={props.tripType === id} onChange={() => props.onChangeTripType(id)} />
          ))}
        </Options>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Departure date">
            <input type="date" required min={today} value={props.departureDate} onChange={(e) => props.onChangeDepartureDate(e.target.value)} className={inputClass} />
          </Field>

          <div role="group" aria-label="Travelers">
            <span className={labelClass}>Travelers</span>
            <div className="flex items-center justify-between border border-slate-300">
              <button type="button" aria-label="Remove traveler" disabled={travelers <= 1} onClick={() => props.onChangeTravelers(travelers - 1)} className={stepperClass}>−</button>
              <output aria-live="polite" className="font-oswald text-lg font-semibold text-primary">{travelers}</output>
              <button type="button" aria-label="Add traveler" disabled={travelers >= MAX_TRAVELERS} onClick={() => props.onChangeTravelers(travelers + 1)} className={stepperClass}>+</button>
            </div>
            <p className={`mt-1.5 text-xs ${travelers >= GROUP_SIZE ? "font-semibold text-emerald-700" : "text-slate-500"}`}>
              {travelers >= GROUP_SIZE
                ? `✓ ${GROUP_DISCOUNT} group discount applied`
                : `${GROUP_DISCOUNT} off for ${GROUP_SIZE}+ travelers`}
            </p>
          </div>
        </div>
      </Section>

      <Section step={2} title="Lead traveler">
        <div className="grid gap-5 sm:grid-cols-2">
          {travelerFields.map(({ label, set, optional, ...input }) => (
            <Field key={label} label={label} optional={optional}>
              <input {...input} required={!optional} onChange={(e) => set(e.target.value)} className={inputClass} />
            </Field>
          ))}
        </div>
      </Section>

      <Section step={3} title="Stay & extras">
        <Options legend="Kathmandu hotel" className="sm:grid-cols-3">
          {HOTEL_TIERS.map((tier) => (
            <Option
              key={tier.id} type="radio" name="hotelTier" title={tier.label}
              detail={tier.extra === 0 ? "Included" : `+${money(tier.extra)}/person`}
              checked={props.hotelTier === tier.id} onChange={() => props.onChangeHotelTier(tier.id)}
            />
          ))}
        </Options>

        <Options legend="Extras" className="grid-cols-1">
          {BOOKING_ADDONS.map((addon) => (
            <Option
              key={addon.id} type="checkbox" title={addon.label} detail={addon.description}
              price={addon.price === 0 ? "Free quote" : `+${money(addon.price)}/person`}
              checked={props.selectedAddons.includes(addon.id)} onChange={() => props.onToggleAddon(addon.id)}
            />
          ))}
        </Options>

        <Field label="Special requests" optional>
          <textarea rows={3} value={props.specialNotes} onChange={(e) => props.onChangeSpecialNotes(e.target.value)} placeholder="Diet, medical needs, extra days, gear rental" className={inputClass} />
        </Field>
      </Section>

      <Section step={4} title="Payment">
        <Options legend="Payment option" className="md:grid-cols-3">
          {payments.map(({ id, ...option }) => (
            <Option key={id} {...option} type="radio" name="paymentMode" checked={props.paymentMode === id} onChange={() => props.onChangePaymentMode(id)} />
          ))}
        </Options>

        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-600">
          <input type="checkbox" required checked={props.acceptedTerms} onChange={(e) => props.onChangeAcceptedTerms(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-primary" />
          I agree to Three Diamond Adventures&apos; booking terms, flexible date-change policy and permit regulations.
        </label>

        <Button type="submit" variant="primary" size="lg" fullWidth arrow className="font-semibold!">
          Confirm Booking Request
        </Button>
      </Section>
    </form>
  );
}