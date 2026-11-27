import { Check } from "lucide-react";
import {
  GARBAGE_DEPOSITS,
  NATIONAL_PARK_FEES,
  RESTRICTED_AREA_FEES,
  TIMS_ROUTES,
} from "./permitsData";

function SectionTitle({ title }: { num?: string; title: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default function PermitTables() {
  return (
    <div className="space-y-14">
      {/* Intro */}
      <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
          Understanding Trekking Permits in Nepal
        </h2>
        <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>
            Nepal&apos;s Himalayan trekking routes pass through national parks,
            conservation areas, and restricted regions. Depending on your
            destination, you may need one or more permits before starting your
            journey.
          </p>
          <p>
            These permits support the protection of Nepal&apos;s natural
            environment, local communities, wildlife, and trekking
            infrastructure. Some remote destinations also require special
            restricted-area permits issued by the Department of Immigration.
          </p>
          <p>
            At Three Diamond Adventures, we help travellers understand every
            permit required for their chosen route and coordinate all
            arrangements before departure.
          </p>
        </div>
      </section>

      {/* 1. National Park & Conservation Area Entry Fees */}
      <section>
        <SectionTitle
          num="01"
          title="1. National Park & Conservation Area Entry Fees"
        />
        <p className="mb-5 font-sans text-sm text-slate-600">
          Entry fees per person, per entry for major Himalayan trekking
          destinations:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-primary text-white">
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Trekking Destination
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Required Area Permit
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Foreign Nationals
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Nepali Citizens
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
              {NATIONAL_PARK_FEES.map((row) => (
                <tr key={row.destination} className="hover:bg-slate-50/80">
                  <td className="px-5 py-3.5 font-semibold text-primary">
                    {row.destination}
                  </td>
                  <td className="px-5 py-3.5">{row.permit}</td>
                  <td className="px-5 py-3.5 font-medium">{row.foreign}</td>
                  <td className="px-5 py-3.5">{row.nepali}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-sans text-xs text-slate-500">
          Source: Nepal Tourism Board and NTNC. Fees are per person and per
          entry. Children below 10 years are exempt from protected-area entry
          fees.
        </p>
      </section>

      {/* 2. Restricted-Area Trekking Permits */}
      <section>
        <SectionTitle num="02" title="2. Restricted-Area Trekking Permits" />
        <p className="mb-5 font-sans text-sm leading-relaxed text-slate-600">
          Remote and culturally sensitive regions require additional permits
          separate from national park or conservation area entry fees, arranged
          through a registered trekking agency.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-primary text-white">
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Trekking Destination
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Permit Season
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Restricted-Area Permit Fee
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
              {RESTRICTED_AREA_FEES.map((row) => (
                <tr
                  key={`${row.destination}-${row.season}`}
                  className="hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 font-semibold text-primary">
                    {row.destination}
                  </td>
                  <td className="px-5 py-3.5">{row.season}</td>
                  <td className="px-5 py-3.5 font-medium">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-sans text-xs text-slate-500">
          Source: Department of Immigration, Government of Nepal.
          Restricted-area permit fees are separate from conservation-area and
          national park entry fees.
        </p>
      </section>

      {/* 3. TIMS Card & Licensed Guide Requirements */}
      <section>
        <SectionTitle
          num="03"
          title="3. TIMS Card & Licensed Guide Requirements"
        />
        <p className="font-sans text-sm leading-relaxed text-slate-600">
          The Trekkers&apos; Information Management System (TIMS) helps
          authorities monitor trekking activities and improve trekker safety. A
          licensed trekking guide and agency-issued TIMS card are mandatory on
          many designated routes, including:
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {TIMS_ROUTES.map((route) => (
            <li
              key={route}
              className="flex items-start gap-2.5 font-sans text-sm text-slate-700"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76B]"
              />
              <span>{route}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-primary text-white">
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Traveller Category
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  TIMS Fee
                </th>
              </tr>
            </thead>
            <tbody className="font-sans text-sm text-slate-700">
              <tr>
                <td className="px-5 py-3.5 font-semibold text-primary">
                  Foreign Nationals
                </td>
                <td className="px-5 py-3.5 font-medium">NPR 2,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-sans text-xs text-slate-500">
          TIMS fees and route-specific requirements should be confirmed before
          departure, as some regions operate local permit systems.
        </p>
      </section>

      {/* 4. Mountaineering Garbage Management Deposit */}
      <section>
        <SectionTitle
          num="04"
          title="4. Mountaineering Garbage Management Deposit"
        />
        <p className="mb-5 font-sans text-sm leading-relaxed text-slate-600">
          The garbage management deposit applies to mountaineering expedition
          teams climbing designated peaks, not to standard trekking journeys
          such as Everest Base Camp, Annapurna Base Camp, or Langtang Valley.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-primary text-white">
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Mountain Category
                </th>
                <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                  Garbage Management Deposit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
              {GARBAGE_DEPOSITS.map((row) => (
                <tr key={row.category} className="hover:bg-slate-50/80">
                  <td className="px-5 py-3.5 font-semibold text-primary">
                    {row.category}
                  </td>
                  <td className="px-5 py-3.5 font-medium">{row.deposit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-sans text-xs text-slate-500">
          These deposits are governed by mountaineering regulations and are not
          standard trekking charges.
        </p>
      </section>
    </div>
  );
}
