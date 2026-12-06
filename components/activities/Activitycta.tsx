import Image from "next/image";
import Button from "@/components/ui/Button";
import { ACTIVITIES_DATA, type ActivityDetail } from "./activityData";

export default function ActivityCTA({
  activity = ACTIVITIES_DATA[0],
}: {
  activity?: ActivityDetail;
}) {
  return (
    <section
      aria-labelledby="activity-cta-heading"
      className="h-[64svh] min-h-96 text-white sm:h-[74svh]  lg:h-[80svh]"
    >
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={activity.heroImage}
          alt={`${activity.title} in ${activity.location}`}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/25 to-black/45"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-xl flex-col items-center px-5 pt-8 text-center sm:pt-10 lg:pt-12">
          <p className="text-xs font-medium uppercase tracking-wider sm:text-sm">
            Explore with us
          </p>
          <h2
            id="activity-cta-heading"
            className="mt-3 max-w-lg text-3xl font-semibold uppercase leading-tight tracking-tight drop-shadow-sm sm:text-4xl lg:text-5xl"
          >
            {activity.title} is waiting for you
          </h2>
          <Button
            href="/booking"
            variant="green"
            className="mt-8"
          >
            Book The Activity
          </Button>
        </div>
      </div>
    </section>
  );
}
