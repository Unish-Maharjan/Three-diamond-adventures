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
          src="/about/about.jpg"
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
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <CustomizeStepper
          stepIndex={stepIndex}
          submitted={submitted}
          onSelectStep={(idx) => {
            if (!submitted) setStepIndex(idx);
          }}
        />

        {/* Form Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-oswald text-3xl font-bold uppercase text-primary">
                Custom Trip Request Received
              </h2>
              <p className="mx-auto mt-2 max-w-lg font-sans text-sm text-slate-600">
                Thank you, {data.fullName || "Traveler"}. Our Kathmandu
                expedition planners are preparing a tailored{" "}
                <strong className="text-primary">{data.destination}</strong>{" "}
                itinerary ({data.duration}, {data.accommodation}) and will email{" "}
                <strong className="text-primary">{data.email}</strong> within 24
                hours.
              </p>
              <div className="mt-7">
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
