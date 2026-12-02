import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function Founder() {
  return (
    <section
      id="founder-intro"
      aria-labelledby="founder-heading"
      className="w-full overflow-x-clip bg-white py-16 sm:py-20 md:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-center gap-10 px-[5%] md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:gap-20 xl:gap-24">
        {/* Left Column: Portrait with soft white bottom dissolve */}
        <div className="flex justify-center md:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden sm:max-w-[400px] lg:max-w-[480px] [mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)]">
            <Image
              src="/about/founder.webp"
              alt="Founder of Three Diamond Adventures"
              fill
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 400px, 360px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Right Column: Editorial Founder Bio */}
        <div className="flex flex-col items-start">
          <h2
            id="founder-heading"
            className="font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl md:text-5xl"
          >
            Meet Our Founder
          </h2>

          {/* <svg
            aria-hidden="true"
            viewBox="0 0 24 20"
            className="mt-4 h-3.5 w-4 fill-[#C6A76B]/75"
          >
            <path d="M0 20V10.5L3.9 0H9.4L6.7 10.5H9.4V20H0ZM14.1 20V10.5L18.1 0H23.6L20.8 10.5H23.6V20H14.1Z" />
          </svg> */}

          <h3 className="mt-5 font-oswald text-xl font-semibold tracking-wide text-primary sm:mt-6 sm:text-2xl">
            A Local Perspective on Every Journey
          </h3>

          <p className="mt-4 max-w-[60ch] font-sans text-base leading-[1.8] text-slate-600 sm:text-[17px]">
            Behind every journey with Three Diamond Adventures is a story shaped
            by the mountains, the people, and the spirit of Nepal. Rooted in
            local experience and a genuine love for the outdoors, our founder
            envisioned a way to share the extraordinary beauty of the Himalayas
            with travellers from around the world. What began as a passion for
            exploring the trails has grown into a commitment to creating
            journeys that go beyond destinations, offering meaningful
            connections with local communities, cultures, and landscapes. With
            careful planning, knowledgeable local guidance, genuine hospitality,
            and a thoughtful approach to every detail, we strive to make each
            adventure as rewarding as it is memorable. From your first
            conversation with us to the moments you experience along the trail,
            we believe every journey should be built on trust, respect, and a
            shared appreciation for the mountains. For us, adventure is not
            simply about reaching a destination, but about the stories,
            friendships, and experiences that stay with you long after you
            return home.
          </p>
        </div>
      </div>
    </section>
  );
}
