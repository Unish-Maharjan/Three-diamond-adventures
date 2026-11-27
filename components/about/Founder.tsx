"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Founder() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".founder-portrait", {
          y: 28,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".founder-copy-item", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="founder"
      aria-labelledby="founder-heading"
      className="w-full overflow-x-clip bg-white py-16 sm:py-24 md:py-28"
    >
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-center gap-10 px-[5%] md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:gap-20 xl:gap-24">
        {/* Left Column: Portrait with soft white bottom dissolve */}
        <div className="founder-portrait flex justify-center md:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden sm:max-w-[400px] lg:max-w-[440px] [mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)]">
            <Image
              src="/about/founder.png"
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
            className="founder-copy-item font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl md:text-5xl"
          >
            Meet Our Founder
          </h2>

          <svg
            aria-hidden="true"
            viewBox="0 0 24 20"
            className="founder-copy-item mt-4 h-3.5 w-4 fill-[#C6A76B]/75"
          >
            <path d="M0 20V10.5L3.9 0H9.4L6.7 10.5H9.4V20H0ZM14.1 20V10.5L18.1 0H23.6L20.8 10.5H23.6V20H14.1Z" />
          </svg>

          <h3 className="founder-copy-item mt-5 font-oswald text-xl font-semibold tracking-wide text-primary sm:mt-6 sm:text-2xl">
            A Local Perspective on Every Journey
          </h3>

          <p className="founder-copy-item mt-4 max-w-[60ch] font-sans text-base leading-[1.8] text-slate-600 sm:text-[17px]">
            Behind every journey with Three Diamond Adventures is a deep-rooted
            connection to the mountains of Nepal. Our founder brings local
            experience, a passion for trekking, and a commitment to making every
            journey thoughtful, safe, and meaningful. From the first conversation
            to the trail itself, we believe the best adventures are built on
            trust, genuine hospitality, and a shared love for the Himalayas.
          </p>
        </div>
      </div>
    </section>
  );
}
