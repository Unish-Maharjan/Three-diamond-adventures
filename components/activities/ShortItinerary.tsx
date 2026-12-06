import type { ActivityItineraryItem } from "./activityData";

export default function ShortItinerary({
  items,
}: {
  items: ActivityItineraryItem[];
}) {
  return (
    <section id="itinerary" aria-labelledby="short-itinerary-heading" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <h2
          id="short-itinerary-heading"
          className="font-sans text-3xl font-bold tracking-tight text-[#173F32] sm:text-4xl"
        >
          Short Itinerary
        </h2>
      </div>

      <ol>
        {items.map((item) => (
          <li
            key={item.day}
            className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-[#A8B99A]/40 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8"
          >
            <span className="font-sans text-lg font-bold text-[#173F32] sm:text-xl">
              Day {item.day}
            </span>
            <p className="font-sans text-base leading-relaxed text-[#244235] sm:text-lg">
              {item.title}. {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
