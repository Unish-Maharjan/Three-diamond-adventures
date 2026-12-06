import Image from "next/image";
import { Clock, Compass, MapPin } from "lucide-react";

export default function Detailhero() {
  return (
    <section
      aria-label="Everest Base Camp Trek"
      className="relative flex min-h-[72svh] w-full items-end overflow-hidden bg-slate-900 text-white"
    >
      <Image
        src="/home/hero/image.webp"
        alt="Snow-capped Himalayan mountain range under a deep teal morning sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-slate-950/35 via-45% to-slate-950/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-slate-950/65 via-slate-950/25 via-55% to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[5%] pt-32 pb-14 sm:pb-18">
        <h1 className="max-w-3xl font-oswald text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Everest Base Camp Trek
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/90 sm:text-lg">
          Journey through Sherpa villages, ancient monasteries, and dramatic
          high-altitude valleys to the foot of the world&apos;s highest peak.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm text-white/90">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            Khumbu, Nepal
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            14 Days
          </span>
          <span className="inline-flex items-center gap-2">
            <Compass aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            Moderate – Challenging
          </span>
        </div>
      </div>
    </section>
  );
}
