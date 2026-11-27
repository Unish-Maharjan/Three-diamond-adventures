import { ExternalLink, Info } from "lucide-react";
import Button from "@/components/ui/Button";
import { IMPORTANT_NOTES, OFFICIAL_SOURCES } from "./permitsData";

export default function PermitNotesAndSources() {
  return (
    <div className="mt-16 space-y-14">
      {/* Important Notes for Travellers */}
      <section>
        <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
          Important Notes for Travellers
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {IMPORTANT_NOTES.map((note) => (
            <div
              key={note.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-colors hover:border-slate-400/80"
            >
              <Info aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              <h3 className="mt-2.5 font-oswald text-lg font-bold uppercase tracking-tight text-primary">
                {note.title}
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-600">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Assistance Banner */}
      <section className="rounded-2xl bg-primary p-7 text-white sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              Explore Nepal with Confidence
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-white/85">
              Three Diamond Adventures handles all national park, conservation
              area, TIMS, and restricted-area permits ahead of your departure so
              you can focus on the trail.
            </p>
          </div>
          <Button href="/customize-trip" variant="primary-inverse" arrow>
            Customize Your Trip
          </Button>
        </div>
      </section>

      {/* Official References & Sources */}
      <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
        <h2 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary sm:text-2xl">
          Official References &amp; Sources
        </h2>
        <p className="mt-1.5 font-sans text-sm text-slate-600">
          For current government regulations, official announcements, and direct
          permit issuance, refer to:
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {OFFICIAL_SOURCES.map((source) => (
            <li key={source.label}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-primary transition-colors hover:text-[#C6A76B]"
              >
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{source.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
