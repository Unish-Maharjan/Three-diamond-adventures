import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const products = [
  {
    title: "Fast-Track",
    description:
      "Designed for busy professionals, our Fast-Track schedules deliver safe.",
    image: "/home/product/product-1.jpg",
    href: "/treks/fast-track",
  },
  {
    title: "8000ers",
    description: "The 14 highest mountains in the world, this is a risky approach in the world ",
    image: "/home/product/product-2.jpg",
    href: "/treks/8000ers",
  },
  {
    title: "Peak Climbing",
    description: "Summit Nepal's iconic trekking peaks with expert guides.",
    image: "/home/product/product-3.jpg",
    href: "/treks/peak-climbing",
  },
  {
    title: "Base Camp Treks",
    description: "Classic Himalayan journeys to the foot of the giants.",
    image: "/home/product/product-4.jpg",
    href: "/treks/base-camp",
  },
];

export default function FeatureGrid() {
  return (
    <section aria-labelledby="featured-trips-heading" className="mx-auto max-w-[1920px] px-[5%] py-16 sm:py-20 md:py-24 bg-white">
      {/* Section Header */}
      <SectionHeading
        id="featured-trips-heading"
        title="Featured Trips"
        subtitle="Find our hand-picked featured trip packages at best price value below."
      />

      {/* Product Cards Grid */}
      <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-4" gapClassName="gap-4">
        {products.map(({ title, description, image, href }) => (
          <Link
            key={title}
            href={href}
            className="group relative block aspect-7/10 overflow-hidden bg-slate-900 
            text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 
            focus-visible:ring-[#C6A76B] focus-visible:ring-offset-2"
          >
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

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
