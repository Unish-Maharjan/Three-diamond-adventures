"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  INITIAL_TRIP_DATA,
  STEPS,
  type TripFormData,
} from "./customizeData";
import {
  CustomizeStepper,
  StepAccommodation,
  StepBudget,
  StepContact,
  StepDates,
  StepDestination,
  StepTravelers,
} from "./CustomizeSteps";

export default function CustomizeTripWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState<TripFormData>(INITIAL_TRIP_DATA);
  const [submitted, setSubmitted] = useState(false);

  const updateData = (patch: Partial<TripFormData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const isLastStep = stepIndex === STEPS.length - 1;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white">
      {/* Top Hero Header */}
      <section className="relative flex min-h-[340px] items-end overflow-hidden bg-primary pt-28 pb-12 text-white sm:min-h-[380px] sm:pb-14">
        <Image
          src="/about/about.webp"
          alt="Himalayan peaks at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/45 to-black/75"
        />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="mt-2 font-oswald text-4xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Plan Your Trip
          </h1>
          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/90 sm:text-base">
            Tell us how you wish to travel. Our expedition leaders will craft a
            bespoke itinerary customized to your pace, dates, and budget.
          </p>
        </div>
      </section>

      {/* Wizard Container */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <CustomizeStepper
          stepIndex={stepIndex}
          submitted={submitted}
          onSelectStep={(idx) => {
            if (!submitted) setStepIndex(idx);
          }}
        />

        {/* Form Card */}
        <div className="border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          {submitted ? (
            <div className="space-y-8 py-2">
              <div>
                <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-widest text-slate-500">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-700">
                    <Check aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  Request Received
                </p>
                <h2 className="mt-2 font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl">
                  We&apos;ve Got Your Trip Details
                </h2>
                <p className="mt-3 max-w-3xl font-sans text-base leading-relaxed text-slate-600">
                  We&apos;ll email a tailored itinerary to{" "}
                  <span className="font-semibold text-primary">
                    {data.email}
                  </span>{" "}
                  within 24 hours.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-6 border-y border-slate-200 py-6 sm:grid-cols-3 sm:gap-8">
                <div>
                  <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Destination
                  </dt>
                  <dd className="mt-2 font-sans text-base font-semibold text-primary">
                    {data.destination}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Duration
                  </dt>
                  <dd className="mt-2 font-sans text-base font-semibold text-primary">
                    {data.duration}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Accommodation
                  </dt>
                  <dd className="mt-2 font-sans text-base font-semibold text-primary">
                    {data.accommodation}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="/trekking" variant="secondary">
                  Browse Treks
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    setSubmitted(false);
                    setStepIndex(0);
                    setData(INITIAL_TRIP_DATA);
                  }}
                >
                  Plan Another Trip
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {stepIndex === 0 && (
                <StepTravelers data={data} onUpdate={updateData} />
              )}
              {stepIndex === 1 && (
                <StepDates data={data} onUpdate={updateData} />
              )}
              {stepIndex === 2 && (
                <StepDestination data={data} onUpdate={updateData} />
              )}
              {stepIndex === 3 && (
                <StepAccommodation data={data} onUpdate={updateData} />
              )}
              {stepIndex === 4 && (
                <StepBudget data={data} onUpdate={updateData} />
              )}
              {stepIndex === 5 && (
                <StepContact data={data} onUpdate={updateData} />
              )}

              {/* Footer Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                {stepIndex > 0 ? (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setStepIndex((prev) => prev - 1)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                ) : (
                  <span className="font-sans text-xs text-slate-500">
                    Step {stepIndex + 1} of {STEPS.length}
                  </span>
                )}

                <Button type="submit" variant="primary" arrow>
                  {isLastStep ? "Submit Trip Request" : "Continue"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
