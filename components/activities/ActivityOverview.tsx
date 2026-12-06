import Image from "next/image";
import { Check } from "lucide-react";
import type { ActivityDetail } from "./activityData";

export default function ActivityOverview({
  activity,
}: {
  activity: ActivityDetail;
}) {
  return (
    <section id="overview" aria-labelledby="activity-overview-heading" className="scroll-mt-24 space-y-8">
      <div>
        <h2
          id="activity-overview-heading"
          className="font-oswald text-3xl font-bold uppercase tracking-tight text-[#173F32] sm:text-4xl"
        >
          Overview
        </h2>
        <p className="mt-4 font-sans text-base leading-relaxed text-[#244235] sm:text-lg">
          {activity.overview}
        </p>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EDE3]">
          <Image
            src={activity.overviewImage}
            alt={activity.title}
            fill
            sizes="(min-width: 768px) 32vw, 90vw"
            className="object-cover"
          />
        </div>

        <ul className="space-y-4">
          {activity.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#244235] sm:text-base"
            >
              <Check
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-[#315C45]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
