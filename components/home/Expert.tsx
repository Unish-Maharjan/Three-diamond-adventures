import SectionHeading from "@/components/ui/SectionHeading";
import TrekCard, { type TrekCardProps } from "@/components/ui/TrekCard";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const treks: TrekCardProps[] = [
  {
    title: "Everest Three Passes",
    description:
      "Ultimate Khumbu challenge linking Kongma La, Cho La, and Renjo La passes.",
    image: "/home/hero/hero-background.webp",
    elevation: "5535m",
    duration: "18 Days",
    href: "/trekking/everest-three-passes",
  },
  {
    title: "8000m Expeditions",
    description:
      "Full-service Sherpa-supported climbs on Everest, Manaslu, and Lhotse.",
    image: "/home/product/product-2.webp",
    elevation: "8848m",
    duration: "45 Days",

    href: "/trekking/8000m-expeditions",
  },
  {
    title: "Kanchenjunga Circuit",
    description:
      "Wild eastern Nepal traverse linking both North and South Base Camps.",
    image: "/about/about.webp",
    elevation: "5143m",
    duration: "22 Days",

    href: "/trekking/kanchenjunga-circuit",
  },
  {
    title: "Ama Dablam Ascent",
    description:
      "Iconic technical ridge climb in the heart of the Khumbu Himalaya.",
    image: "/about/ourvision/mountain.webp",
    elevation: "6812m",
    duration: "26 Days",

    href: "/trekking/ama-dablam-ascent",
  },
];

export default function Expert() {
  return (
    <section
      aria-labelledby="expert-treks-heading"
      className="mx-auto max-w-[1920px] bg-white px-[5%] py-16 sm:py-18 md:py-16"
    >
      <SectionHeading
        id="expert-treks-heading"
        title="Treks For Experts"
        subtitle="Demanding expeditions, remote high passes, and technical ascents built for seasoned mountaineers."
      />

      <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-4">
        {treks.map((trek) => (
          <TrekCard key={trek.title} bookingOpen {...trek} />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
