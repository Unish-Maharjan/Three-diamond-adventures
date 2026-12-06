"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  Compass,
  Mail,
  MapPin,
  Mountain,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { FormSuccessState } from "./ContactFormShared";
import GeneralEnquiryForm from "./GeneralEnquiryForm";

const TRUST_HIGHLIGHTS = [
  { label: "Expert Guides", icon: Mountain },
  { label: "Safe & Reliable", icon: ShieldCheck },
  { label: "Unforgettable Journeys", icon: Compass },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Contact Three Diamond Adventures"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10 lg:min-h-screen"
    >
      {/* Full-Bleed Background Image */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <Image
          src="/images/contact.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/55
         via-slate-950/25 to-slate-950/5" />
      </div>

      {/* Main Split Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[5%] py-4">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro + Direct Contact Info */}
          <div className=" lg:col-span-6">
            <h1 className="font-oswald text-4xl font-bold uppercase tracking-tight
             text-white  sm:text-5xl lg:text-[60px] lg:leading-[1.05]">
              Contact Us
            </h1>

            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-white/90 sm:text-base">
              Have questions or planning your next adventure?
              <br className="hidden sm:inline" /> We&apos;re here to help.
            </p>

            <ul className="mt-7 space-y-3.5 font-sans text-sm text-white/95 sm:text-[15px]">
              <li className="flex items-center gap-3.5">
                <MapPin
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 stroke-[1.6] text-white"
                />
                <span>Thamel, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-3.5">
                <Mail
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 stroke-[1.6] text-white"
                />
                <a
                  href="mailto:info@threediamondadventures.com"
                  className="transition-colors hover:text-white"
                >
                  info@threediamondadventures.com
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <Phone
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 stroke-[1.6] text-white"
                />
                <a
                  href="tel:+9779860107268"
                  className="transition-colors hover:text-white"
                >
                  +977 9860107268
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Frosted Light Message Card */}
          <div className="lg:col-span-6 lg:pl-4">
            <div className="-2xl border border-white/60 bg-white/92 p-6 backdrop-blur-md sm:p-7 lg:p-8">
              {submitted ? (
                <FormSuccessState
                  activeTab="general"
                  onReset={() => setSubmitted(false)}
                />
              ) : (
                <GeneralEnquiryForm onSubmit={handleSubmit} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      {/* <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[5%] pt-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-sans text-xs font-medium text-white/90 sm:text-sm">
          {TRUST_HIGHLIGHTS.map(({ label, icon: Icon }, index) => (
            <div key={label} className="flex items-center gap-6">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-white/25 sm:inline-block"
                />
              )}
              <div className="flex items-center gap-2.5">
                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 stroke-[1.75] text-white/90"
                />
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
