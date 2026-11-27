import Image from "next/image";
import { AlertTriangle, Check, ShieldAlert, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  ADVISORY_SECTIONS,
  COVERAGE_CHECKLIST,
  PRE_DEPARTURE_CHECKLIST,
} from "./advisoryData";

export default function TravelAdvisoryPage() {
  return (
    <div className="w-full bg-white">
      {/* Top Hero Banner */}
      <section className="relative flex min-h-[340px] items-end overflow-hidden bg-primary pt-28 pb-12 text-white sm:min-h-[380px] sm:pb-14">
        <Image
          src="/about/about.jpg"
          alt="Himalayan peaks and trails in Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/45 to-black/75"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-oswald text-4xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Travel Insurance &amp; Safety Advisory
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-white/90 sm:text-base">
            Travel with Confidence, Explore Nepal with Peace of Mind
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Intro */}
        <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
          <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
            Travel with Confidence, Explore Nepal with Peace of Mind
          </h2>
          <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              At Three Diamond Adventures, your safety and well-being are
              central to every journey we plan. Whether you&apos;re trekking
              through the Himalayas, exploring remote mountain trails, or
              discovering Nepal&apos;s cultural destinations, we want you to
              enjoy every experience with confidence.
            </p>
            <p>
              Adventure travel can involve unexpected challenges, particularly
              in remote and high-altitude regions. We therefore strongly
              recommend purchasing comprehensive travel insurance before
              beginning your journey with us.
            </p>
          </div>
        </section>

        {/* First Guidance Section */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
            {ADVISORY_SECTIONS[0].title}
          </h2>
          <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
            {ADVISORY_SECTIONS[0].paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* Emergency Evacuation & High-Altitude Protection */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-center gap-2.5">
            <ShieldAlert
              aria-hidden="true"
              className="h-5 w-5 text-[#C6A76B]"
            />
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
              Emergency Evacuation and High-Altitude Protection
            </h2>
          </div>
          <p className="mt-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
            Nepal&apos;s mountainous terrain can make access to medical
            facilities difficult, especially in remote trekking regions.
            Conditions such as Acute Mountain Sickness (AMS), serious injuries,
            or sudden illness may require urgent medical attention or helicopter
            evacuation.
          </p>
          <p className="mt-4 font-sans text-sm font-semibold text-primary">
            Before travelling, confirm that your insurance policy covers:
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COVERAGE_CHECKLIST.map((item) => (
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
          <p className="mt-5 font-sans text-xs text-slate-500">
            Coverage limits, altitude restrictions, and activity exclusions vary
            between insurers. Make sure your policy matches the actual
            activities and elevation of your planned adventure.
          </p>
        </section>

        {/* Provider & Safety Commitment Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ADVISORY_SECTIONS.slice(1).map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
            >
              <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
                {section.title}
              </h2>
              <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-slate-600">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Prepare Before You Depart */}
        <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              aria-hidden="true"
              className="h-5 w-5 text-[#C6A76B]"
            />
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
              Prepare Before You Depart
            </h2>
          </div>
          <p className="mt-2 font-sans text-sm text-slate-600">
            Before starting your adventure with Three Diamond Adventures, make
            sure you have checked off the following items:
          </p>
          <ul className="mt-5 space-y-3">
            {PRE_DEPARTURE_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-sans text-sm text-slate-700"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-primary text-white">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA Banner */}
        <section className="rounded-2xl bg-primary p-7 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                Explore Further. Experience Nepal with Confidence.
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/85">
                With the right insurance and the support of Three Diamond
                Adventures, you can focus on discovering Nepal&apos;s mountains,
                landscapes, and culture while being better prepared for the
                unexpected.
              </p>
            </div>
            <Button href="/contact" variant="primary-inverse" arrow>
              Speak to an Expert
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
              <strong className="text-primary">Important Disclaimer:</strong>{" "}
              The information above is provided as general travel guidance and
              does not constitute insurance or medical advice. Three Diamond
              Adventures does not endorse or guarantee any particular insurance
              provider or policy. Travellers are responsible for independently
              verifying policy coverage, exclusions, eligibility, and claim
              conditions before purchasing insurance.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
