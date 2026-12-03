"use client";

import { BOOKING_ADDONS, HOTEL_TIERS } from "./bookingData";

const inputClass =
  "w-full border border-slate-300 bg-white px-4 py-3 text-base text-primary placeholder:text-slate-400 focus:border-primary focus:outline-none";
const labelClass = "mb-2 block text-base font-medium text-primary";
const optionClass =
  "flex cursor-pointer gap-3 border border-slate-200 p-4 hover:border-primary has-checked:border-primary has-checked:bg-slate-50";

interface BookingStepDetailsProps {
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
}

export default function BookingStepDetails(props: BookingStepDetailsProps) {
  const travelerFields = [
    { label: "Full name", value: props.fullName, set: props.onChangeFullName, type: "text", placeholder: "As shown on passport", autoComplete: "name" },
    { label: "Email address", value: props.email, set: props.onChangeEmail, type: "email", placeholder: "you@example.com", autoComplete: "email" },
    { label: "Phone / WhatsApp", value: props.phone, set: props.onChangePhone, type: "tel", placeholder: "+1 555 234 5678", autoComplete: "tel" },
    { label: "Country of residence", value: props.country, set: props.onChangeCountry, type: "text", placeholder: "e.g. Australia", autoComplete: "country-name" },
    { label: "Passport number", value: props.passportNumber, set: props.onChangePassportNumber, type: "text", placeholder: "Needed later for permits", autoComplete: "off", optional: true },
    { label: "Emergency contact", value: props.emergencyContact, set: props.onChangeEmergencyContact, type: "text", placeholder: "Name and phone", autoComplete: "off", optional: true },
  ];

  return (
    <>
      {/*  Lead traveler  */}
      <section className="border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-semibold text-primary">Lead traveler details</h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {travelerFields.map(({ label, value, set, optional, ...input }) => (
            <label key={label} className="block">
              <span className={labelClass}>
                {label}
                {optional && <span className="ml-1 font-normal text-slate-500">(optional)</span>}
              </span>
              <input
                {...input}
                required={!optional}
                value={value}
                onChange={(event) => set(event.target.value)}
                className={inputClass}
              />
            </label>
          ))}
        </div>
      </section>

      {/*  Stay and extras  */}
      <section className="space-y-8 border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-semibold text-primary">Stay and extras</h2>

        {/* Hotel */}
        <fieldset>
          <legend className={labelClass}>Kathmandu hotel</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {HOTEL_TIERS.map((tier) => (
              <label key={tier.id} className={`${optionClass} items-center`}>
                <input
                  type="radio"
                  name="hotelTier"
                  checked={props.hotelTier === tier.id}
                  onChange={() => props.onChangeHotelTier(tier.id)}
                  className="h-4 w-4 accent-primary"
                />
                <span className="text-base font-medium text-primary">{tier.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Extras */}
        <fieldset>
          <legend className={labelClass}>Optional extras</legend>
          <div className="space-y-3">
            {BOOKING_ADDONS.map((addon) => (
              <label key={addon.id} className={`${optionClass} items-start`}>
                <input
                  type="checkbox"
                  checked={props.selectedAddons.includes(addon.id)}
                  onChange={() => props.onToggleAddon(addon.id)}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <span>
                  <span className="block text-base font-medium text-primary">{addon.label}</span>
                  <span className="mt-1 block text-sm text-slate-500">{addon.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Notes */}
        <label className="block">
          <span className={labelClass}>
            Special requests
            <span className="ml-1 font-normal text-slate-500">(optional)</span>
          </span>
          <textarea
            rows={3}
            value={props.specialNotes}
            onChange={(event) => props.onChangeSpecialNotes(event.target.value)}
            placeholder="Diet, medical needs, extra days, gear rental"
            className={inputClass}
          />
        </label>
      </section>
    </>
  );
}