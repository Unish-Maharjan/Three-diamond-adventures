import SectionHeading from "@/components/ui/SectionHeading";
import TrekCard, { type TrekCardProps } from "@/components/ui/TrekCard";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const treks: TrekCardProps[] = [
  {
    title: "Poon Hill Sunrise",
    description:
      "Golden dawn views over Annapurna and Dhaulagiri through rhododendron forests.",
    image: "/home/countries/nepal.webp",
    elevation: "3210m",
    duration: "5 Days",
    href: "/trekking/poon-hill-sunrise",
  },
  {
    title: "Mardi Himal Ridge",
    description:
      "Quiet alpine ridge trail leading directly beneath towering Machapuchare.",
    image: "/home/product/product-1.webp",
    elevation: "4500m",
    duration: "6 Days",
    href: "/trekking/mardi-himal-ridge",
  },
  {
    title: "Langtang Valley",
    description:
      "Glacial valley close to Kathmandu rich in Tamang culture and mountain vistas.",
    image: "/about/ourstory/story-2.webp",
    elevation: "4984m",
    duration: "8 Days",
    href: "/trekking/langtang-valley",
  },
  {
    title: "Pikey Peak",
    description:
      "Lower Solukhumbu ridge famed for sweeping sunrise panoramas of Mt. Everest.",
    image: "/about/ourstory/story-3.webp",
    elevation: "4065m",
    duration: "7 Days",
    href: "/trekking/pikey-peak",
  },
];

export default function Begineer() {
  return (
    <section
      aria-labelledby="beginner-treks-heading"
      className="mx-auto max-w-[1920px] bg-white px-[5%] py-16 sm:py-18 md:py-16"
    >
      <SectionHeading
        id="beginner-treks-heading"
        title="Treks For Beginners"
        subtitle="Gentle altitudes, welcoming villages, and panoramic Himalayan views ideal for first-time trekkers."
      />

      <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-4">
        {treks.map((trek) => (
          <TrekCard key={trek.title} bookingOpen {...trek} />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
