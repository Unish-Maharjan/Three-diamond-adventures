import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const products = [
  {
    title: "Bunjee Jumping",
    description:
      "Designed for busy professionals, our Fast-Track schedules deliver safe.",
    image: "/home/adventure/bungee-jumping.webp",
    href: "/trekking",
  },
  {
    title: "Rafting",
    description: "The 14 highest mountains in the world, this is a risky approach in the world ",
    image: "/home/adventure/rafting.webp",
    href: "/expedition",
  },
  {
    title: "Paraglyding",
    description: "Summit Nepal's iconic trekking peaks with expert guides.",
    image: "/home/adventure/para.jpg",
    href: "/expedition",
  },
  {
    title: "Jungle Safari",
    description: "Classic Himalayan journeys to the foot of the giants.",
    image: "/home/adventure/jungle.webp",
    href: "/treks/base-camp",
  },
];

export default function FeatureGrid() {
  return (
    <section
      aria-labelledby="featured-trips-heading"
      className="mx-auto max-w-[1920px] bg-[#F7F6EF] px-[5%] py-16 sm:py-20 md:py-24"
    >
      {/* Section Header */}
      <SectionHeading
        id="featured-trips-heading"
        title="Featured Trips"
        subtitle="Find our hand-picked featured trip packages at best price value below."
        titleClassName="text-[#173F32]!"
        subtitleClassName="text-[#315C45]!"
      />

      {/* Product Cards Grid */}
      <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-4" gapClassName="gap-4">
        {products.map(({ title, image, href }) => (
          <Link
            key={title}
            href={""}
            className="group relative block aspect-7/10 overflow-hidden
             bg-[#173F32] text-[#F7F6EF] focus-visible:outline-none"
          >
            <Image 
              src={image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0E2920]/80 via-[#173F32]/15 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-8">
              <h3 className="font-oswald text-2xl font-medium tracking-wide">{title}</h3>
              {/* <p className="mt-1 max-w-[34ch] text-sm leading-relaxed text-white/90">
                {description}
              </p> */}
            </div>
          </Link>
        ))}
      </MobileDragCarousel>
    </section>
  );
}
