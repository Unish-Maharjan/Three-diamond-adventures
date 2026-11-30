import Image from "next/image";

const INTRO_IMAGES = [
  {
    src: "/home/adventure/para.jpg",
    alt: "Tandem paragliding high above Pokhara valley and Phewa Lake",
    className: "row-span-2",
    sizes: "(min-width: 1024px) 22vw, 90vw",
  },
  {
    src: "/home/adventure/bungee-jumping.jpg",
    alt: "Bungee jumping into a deep Himalayan river gorge in Nepal",
    className: "",
    sizes: "(min-width: 1024px) 30vw, 90vw",
  },
  {
    src: "/home/adventure/jungle.jpg",
    alt: "Wildlife safari through lush Terai grasslands in Nepal",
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
            Beyond the Trails, Into{" "}
            <span className="text-primary">Adventure</span>
          </h2>
          <p className="mt-5 max-w-[64ch] font-sans text-base leading-[1.75] text-slate-700 sm:text-lg sm:leading-[1.8]">
            Nepal isn&apos;t only about high mountain passes—it&apos;s a
            playground for adrenaline and wild discovery. Soar above Phewa Lake
            by paraglider, leap into dramatic river canyons, paddle Grade IV
            Himalayan rapids, or track wildlife across lush Terai jungles with
            certified local specialists handling every detail.
          </p>
        </div>
      </div>
    </section>
  );
}
