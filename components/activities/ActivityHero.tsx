import Image from "next/image";
import { Clock, Compass, MapPin } from "lucide-react";
import type { ActivityDetail } from "./activityData";

export default function ActivityHero({ activity }: { activity: ActivityDetail }) {
  return (
    <section
      aria-label={activity.title}
      className="relative flex min-h-[72svh] w-full items-end overflow-hidden bg-[#173F32] text-white"
    >
      <Image
        src={activity.heroImage}
        alt={activity.title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-[#0D281F]/80 via-[#173F32]/35 via-45% to-[#0D281F]/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-[#0D281F]/65 via-[#173F32]/25 via-55% to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[5%] pt-32 pb-14 sm:pb-18">
        <h1 className="max-w-3xl font-oswald text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {activity.title}
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/90 sm:text-lg">
          {activity.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm text-white/90">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            {activity.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            {activity.duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Compass aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
            {activity.difficulty}
          </span>
        </div>
      </div>
    </section>
  );
}
