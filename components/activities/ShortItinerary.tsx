import type { ActivityItineraryItem } from "./activityData";

export default function ShortItinerary({
  items,
}: {
  items: ActivityItineraryItem[];
}) {
  return (
    <section aria-labelledby="short-itinerary-heading">
      <h2
        id="short-itinerary-heading"
        className="font-oswald text-3xl font-bold uppercase tracking-tight text-[#173F32] sm:text-4xl"
      >
        Short Itinerary
      </h2>

      <ol className="mt-8 space-y-6 border-l border-[#A8B99A] pl-6 sm:pl-8">
        {items.map((item) => (
          <li key={item.day} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#315C45] ring-4 ring-[#F7F6EF] sm:-left-[37px]"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-lg font-semibold text-[#173F32]">
                Day {item.day}: {item.title}
              </h3>
              <span className="font-sans text-xs font-medium text-[#315C45]">
                {item.meta}
              </span>
            </div>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[#244235] sm:text-base">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
