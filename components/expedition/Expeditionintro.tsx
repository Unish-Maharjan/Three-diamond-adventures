import Image from "next/image";

const INTRO_IMAGES = [
  {
    src: "/product/product-2.webp",
    alt: "Towering 8,000m snow-capped Manaslu massif in the Nepal Himalayas",
    className: "row-span-2",
    sizes: "(min-width: 1024px) 22vw, 90vw",
  },
  {
    src: "/home/hero/hero-background.webp",
    alt: "High-altitude Himalayan ridge rising above alpine glaciers",
    className: "",
    sizes: "(min-width: 1024px) 30vw, 90vw",
  },
  {
    src: "/home/product/product-3.webp",
    alt: "Mountaineer ascending a snowy Himalayan summit ridge",
    className: "",
    sizes: "(min-width: 1024px) 30vw, 90vw",
  },
];

export default function ExpeditionIntro() {
  return (
    <section
      aria-labelledby="expedition-intro-heading"
      className="bg-white px-[5%] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1760px] items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-20">
        <div className="grid h-[360px] grid-cols-[0.82fr_1.18fr] grid-rows-2 gap-3 sm:h-[480px] sm:gap-4 lg:h-[540px]">
          {INTRO_IMAGES.map((image) => (
            <div
              key={image.src}
              className={`relative overflow-hidden bg-slate-100 shadow-sm ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={image.sizes}
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
          ))}
        </div>

        <div className="max-w-3xl lg:pl-1">
          <h2
            id="expedition-intro-heading"
            className="font-sans text-4xl font-medium leading-[1.08] tracking-tight text-primary sm:text-5xl xl:text-[58px]"
          >
            Built for the World&apos;s{" "}
            <span className="text-primary">Highest Peaks</span>
          </h2>
          <p className="mt-5 max-w-[64ch] font-sans text-base leading-[1.75] text-slate-700 sm:text-lg sm:leading-[1.8]">
            High-altitude mountaineering demands precision, patience, and deep
            respect for the mountain. From 6,000m technical climbing peaks to
            8,000m Himalayan giants, our veteran Sherpa leaders manage every
            detail—base camp logistics, fixed lines, weather windows, and safety
            support—so you can focus on the summit.
          </p>
        </div>
      </div>
    </section>
  );
}
