import Image from "next/image";

const INTRO_IMAGES = [
  {
    src: "/home/product/product-2.jpg",
    alt: "Snow-covered Himalayan peak beneath a clear sky",
    className: "row-span-2",
    sizes: "(min-width: 1024px) 22vw, 90vw",
  },
  {
    src: "/home/product/product-1.jpg",
    alt: "Climber preparing for an alpine ascent",
    className: "",
    sizes: "(min-width: 1024px) 30vw, 90vw",
  },
  {
    src: "/home/adventure/rafting.jpg",
    alt: "Travelers rafting through a Nepalese river",
    className: "",
    sizes: "(min-width: 1024px) 30vw, 90vw",
  },
];

export default function ActivityIntro() {
  return (
    <section
      aria-labelledby="activity-intro-heading"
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
            id="activity-intro-heading"
            className="font-sans text-4xl font-medium leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-[58px]"
          >
            Your Journey, Our{" "}
            <span className="text-primary">Responsibility</span>
          </h2>
          <p className="mt-5 max-w-[64ch] font-sans text-base leading-[1.75] text-slate-700 sm:text-lg sm:leading-[1.8]">
            At Three Diamond Adventures, your safety, comfort, and trust come
            first. From experienced local guides and carefully planned
            itineraries to reliable on ground support, we take care of the
            details so you can explore Nepal with confidence. Every journey is
            thoughtfully crafted around your interests, pace, and
            preferences because your adventure deserves more than just a
            destination. It deserves a team you can trust.
          </p>
        </div>
      </div>
    </section>
  );
}
