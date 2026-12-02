import SectionHeading from "@/components/ui/SectionHeading";
import TrekCard, { type TrekCardProps } from "@/components/ui/TrekCard";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const treks: TrekCardProps[] = [
  {
    title: "Everest Base Camp",
    description:
      "Classic Khumbu trail through Sherpa villages to the foot of Mt. Everest.",
    image: "/home/product/product-4.webp",
    elevation: "5364m",
    duration: "14 Days",

    href: "/trekking/everest-base-camp",
  },
  {
    title: "Annapurna Base Camp",
    description:
      "Walk into a natural amphitheater surrounded by 7,000m and 8,000m giants.",
    image: "/about/ourstory/story-1.webp",
    elevation: "4130m",
    duration: "11 Days",

    href: "/trekking/annapurna-base-camp",
  },
  {
    title: "Manaslu Circuit",
    description:
      "Remote Himalayan circuit crossing dramatic Larkya La Pass above 5,100m.",
    image: "/home/product/product-3.webp",
    elevation: "5106m",
    duration: "14 Days",

    href: "/trekking/manaslu-circuit",
  },
  {
    title: "Gokyo Lakes & Renjo La",
    description:
      "Turquoise glacial lakes and high-pass views over Everest, Cho Oyu, and Makalu.",
    image: "/home/countries/tibet.webp",
    elevation: "5360m",
    duration: "15 Days",

    href: "/trekking/gokyo-lakes-renjo-la",
  },
];

export default function Intermediate() {
  return (
    <section
      aria-labelledby="intermediate-treks-heading"
      className="mx-auto max-w-[1920px] bg-white px-[5%] py-16 sm:py-18 md:py-16"
    >
      <SectionHeading
        id="intermediate-treks-heading"
        title="Treks For Intermediate"
        subtitle="Classic high-altitude routes crossing mountain passes and iconic Himalayan base camps."
      />

      <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-4">
        {treks.map((trek) => (
          <TrekCard key={trek.title} bookingOpen {...trek} />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
