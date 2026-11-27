import { AlertTriangle, Check, ExternalLink, Info } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  EXTENSION_FEES,
  GRATIS_ELIGIBILITY,
  TOURIST_VISA_FEES,
  VISA_IMPORTANT_INFO,
} from "./visaData";

export default function VisaSectionsFeesAndNotes() {
  return (
    <div className="mt-12 space-y-12">
      {/* 6 & 7. Visa Fees + Extension Fees */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
            6. Nepal Tourist Visa Fees
          </h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-primary text-white">
                  <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                    Visa Duration
                  </th>
                  <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                    Fee (USD)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
                {TOURIST_VISA_FEES.map((row) => (
                  <tr key={row.duration}>
                    <td className="px-5 py-3.5 font-semibold text-primary">
                      {row.duration}
                    </td>
                    <td className="px-5 py-3.5 font-medium">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-sans text-xs text-slate-500">
            Standard multiple-entry tourist visa fees for foreign nationals.
          </p>
        </section>

        <section>
          <h2 className="mb-4 font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
            7. Tourist Visa Extension Fees
          </h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-primary text-white">
                  <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                    Extension Type
                  </th>
                  <th className="px-5 py-3.5 font-oswald text-xs font-semibold uppercase tracking-wider">
                    Fee (USD)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
                {EXTENSION_FEES.map((row) => (
                  <tr key={row.type}>
                    <td className="px-5 py-3.5 font-semibold text-primary">
                      {row.type}
                    </td>
                    <td className="px-5 py-3.5 font-medium">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-sans text-xs text-slate-500">
            Maximum permitted tourist stay is generally 150 days within a
            calendar visa year (January–December).
          </p>
        </section>
      </div>

      {/* 8. Gratis Visas */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
          8. Gratis (Free) Tourist Visas
        </h2>
        <p className="mt-2 font-sans text-sm text-slate-600">
          Certain travellers may qualify for a free tourist visa under
          Nepal&apos;s visa policies:
        </p>
        <ul className="mt-4 space-y-2.5">
          {GRATIS_ELIGIBILITY.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-sans text-sm text-slate-700"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76B]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Important Information */}
      <section>
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
          9. Important Information for Travellers
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VISA_IMPORTANT_INFO.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-colors hover:border-slate-400/80"
            >
              <Info aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              <h3 className="mt-2.5 font-oswald text-lg font-bold uppercase tracking-tight text-primary">
                {item.title}
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="rounded-2xl bg-primary p-7 text-white sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              Travel Prepared. Explore Freely.
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-white/85">
              At Three Diamond Adventures, we want every traveller to begin
              their Nepal experience with confidence—whether heading toward
              Everest Base Camp, Mustang, or cultural valleys.
            </p>
          </div>
          <Button
            href="https://www.immigration.gov.np"
            target="_blank"
            rel="noreferrer"
            variant="light"
          >
            Department of Immigration
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A76B]"
          />
          <p className="font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
            <strong className="text-primary">Disclaimer:</strong> This guide is
            provided for general travel information and does not constitute
            immigration or legal advice. Visa rules, fees, eligibility, and
            entry requirements may change without notice. Three Diamond
            Adventures does not issue visas or guarantee visa approval.
          </p>
        </div>
      </section>
    </div>
  );
}
