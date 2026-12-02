import Image from "next/image";

export default function ActivityIntro() {
  return (
    <section
      aria-labelledby="activity-intro-heading"
      className="bg-[#E9EDE3] px-[5%] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1760px] items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-20">
        <div className="relative h-[320px] w-full overflow-hidden bg-[#D7DFCE] sm:h-[440px] lg:h-[520px]">
          <Image
            src="/home/adventure/jungle.webp"
            alt="Wildlife safari through lush Terai grasslands in Nepal"
            fill
            sizes="(min-width: 1024px) 48vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
          />
        </div>

        <div className="max-w-3xl lg:pl-1">
          <h2
            id="activity-intro-heading"
            className="font-sans text-4xl font-medium leading-[1.08] tracking-tight text-[#173F32] sm:text-5xl xl:text-[58px]"
          >
            Beyond the Trails, Into{" "}
            <span className="text-[#315C45]">Adventure</span>
          </h2>
          <p className="mt-5 max-w-[64ch] font-sans text-base leading-[1.75] text-[#244235] sm:text-lg sm:leading-[1.8]">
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
