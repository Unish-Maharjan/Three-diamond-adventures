import { Check, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  APPLICATION_STEPS,
  NON_VOA_COUNTRIES,
  REQUIRED_DOCUMENTS,
} from "./visaData";

function SectionTitle({ title }: { num?: string; title: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default function VisaSectionsPrimary() {
  return (
    <div className="space-y-12">
      {/* Intro */}
      <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
          Plan Your Visit to Nepal with Confidence
        </h2>
        <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>
            Whether you&apos;re joining Three Diamond Adventures for a Himalayan
            trek, an alpine expedition, or a cultural exploration, arranging the
            correct travel visa is an important part of preparing for your trip.
          </p>
          <p>
            Most foreign nationals require a valid visa to enter Nepal. Depending
            on your nationality and travel plans, you may be eligible for a visa
            on arrival or may need to obtain a visa through a Nepalese
            diplomatic mission before travelling.
          </p>
          <p>
            The following guide covers the general tourist visa process,
            application options, fees, and important entry requirements. Always
            confirm the latest requirements with Nepal&apos;s Department of
            Immigration before departure.
          </p>
        </div>
      </section>

      {/* 1. Do You Need a Visa? */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <SectionTitle num="01" title="1. Do You Need a Visa to Visit Nepal?" />
        <div className="space-y-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>
            Most international travellers need a valid tourist visa to enter
            Nepal. Indian citizens do not require a visa, while citizens of
            other countries generally need to obtain one before or upon arrival.
          </p>
          <p>
            Tourist visas are intended for leisure travel, including trekking,
            mountaineering, sightseeing, cultural experiences, and holidays.
          </p>
          <p>
            If you intend to work, study, or conduct business in Nepal, you must
            obtain the appropriate visa authorization from the Department of
            Immigration.
          </p>
        </div>
      </section>

      {/* 2. Where Can You Apply? */}
      <section>
        <SectionTitle num="02" title="2. Where Can You Apply for a Nepal Visa?" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <h3 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
              Visa on Arrival
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-slate-600">
              Eligible travellers can obtain a tourist visa at immigration
              counters at Tribhuvan International Airport (Kathmandu), as well as
              designated international airports and land entry points.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <h3 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
              Apply Before Travelling
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-slate-600">
              You can apply through a Nepalese Embassy or Diplomatic Mission in
              your country before departure to avoid immigration queues upon
              arrival.
            </p>
          </div>
        </div>
        <p className="mt-3 font-sans text-xs text-slate-500">
          During peak tourist seasons, waiting times at immigration counters may
          be longer than usual. Completing the online application before
          travelling is strongly recommended.
        </p>
      </section>

      {/* 3. Online Visa Application Process */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <SectionTitle num="03" title="3. Online Visa Application Process" />
        <ol className="mt-4 space-y-3">
          {APPLICATION_STEPS.map((step, idx) => (
            <li key={step} className="flex items-start gap-3.5">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-primary font-oswald text-xs font-bold text-white">
                {idx + 1}
              </span>
              <span className="font-sans text-sm leading-relaxed text-slate-700">
                {step}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 font-sans text-xs text-slate-500">
          The online application receipt is generally valid for 15 days, so plan
          your application close to your arrival date.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50 px-5 py-4">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#C6A76B]">
              Official Visa Application Portal
            </p>
            <p className="font-oswald text-lg font-bold uppercase text-primary">
              Department of Immigration – Government of Nepal
            </p>
          </div>
          <Button
            href="https://nepaliport.immigration.gov.np"
            target="_blank"
            rel="noreferrer"
            variant="primary"
            size="sm"
          >
            Apply Online
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
        </div>
      </section>

      {/* 4. Countries Not Eligible for Visa on Arrival */}
      <section>
        <SectionTitle
          num="04"
          title="4. Countries Not Eligible for Visa on Arrival"
        />
        <p className="mb-5 font-sans text-sm leading-relaxed text-slate-600">
          Citizens of the following countries are generally required to obtain a
          visa before travelling to Nepal through a Nepalese diplomatic mission:
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {NON_VOA_COUNTRIES.map((country, idx) => (
            <div
              key={country}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs"
            >
              <span className="font-oswald text-sm font-bold text-[#C6A76B]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-sans text-sm font-medium text-primary">
                {country}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 font-sans text-xs leading-relaxed text-slate-500">
          Refugees holding travel documents are also listed among those not
          eligible for visa on arrival. Contact the nearest Nepalese Embassy
          before making travel arrangements.
        </p>
      </section>

      {/* 5. Documents Required */}
      <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
        <SectionTitle
          num="05"
          title="5. Documents Required for a Tourist Visa"
        />
        <ul className="mt-4 space-y-2.5">
          {REQUIRED_DOCUMENTS.map((doc) => (
            <li
              key={doc}
              className="flex items-start gap-2.5 font-sans text-sm text-slate-700"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76B]"
              />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-sans text-xs text-slate-500">
          Diplomatic, official, and travel document holders may require
          additional official documentation from the relevant Nepalese Embassy.
        </p>
      </section>
    </div>
  );
}
