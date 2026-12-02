"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Edit your chapters here (images alternate left / right automatically)
const chapters = [
  {
    title: "Our Vision.",
    body: "To become a trusted name in Nepal's adventure tourism, inspiring people from around the world to discover the beauty of the Himalayas, embrace new perspectives, and connect meaningfully with the places and people they encounter.",
    image: "/about/ourstory/story-2.webp",
    alt: "Traditional Nepalese stone mountain village along a misty stone-paved trail",
    position: "object-center",
  },
  {
    title: "Our Mission.",
    body: "To create meaningful and thoughtfully organized adventures through local expertise, genuine hospitality, and a commitment to responsible travel, ensuring every journey brings travellers closer to Nepal's landscapes, culture, and communities.",
    image: "/about/ourstory/story-1.webp",
    alt: "Trekkers hiking a high-altitude ridge trail toward snow-capped peaks in Nepal",
    position: "object-[42%_center]",
  },
];
export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".story-row").forEach((row) => {
          const q = gsap.utils.selector(row);
          const scrub = {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          };

          // Let the photo drift gently as each story row enters and leaves view.
          gsap.fromTo(
            q(".story-image"),
            { yPercent: -30 },
            { yPercent: 12, ease: "none", scrollTrigger: scrub },
          );

          // Scroll: paragraph words light up
          gsap.fromTo(
            q(".story-text"),
            { opacity: 0.15 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: q(".story-body")[0], start: "top 90%", end: "bottom 60%", scrub: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="our-story"
      aria-labelledby="our-story-heading"
      className="w-full overflow-x-clip bg-white px-[5%] pb-16 sm:pb-20 md:pb-16"
    >

      {/* <SectionHeading id="our-story-heading" title="Our Story" /> */}

      <div className="mt-14 flex flex-col gap-16 md:mt-16 md:gap-24">
        {chapters.map((chapter, i) => (
          <div key={chapter.title} className="story-row grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            {/* Image */}
            <div
              className={`story-media relative aspect-4/5 max-h-140 w-full overflow-hidden bg-slate-100
                 ${
                i % 2 === 0 ? "md:order-2" : ""
              }`}
            >
              <div className="story-zoom absolute inset-0">
                <div className="story-image absolute inset-x-0 -top-[15%] h-[130%]">
                  <Image
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    sizes="(min-width: 768px) 46vw, 90vw"
                    className={`object-cover ${chapter.position}`}
                  />
                </div>
              </div>
            </div>

            {/* Text */}
            <div className={i === 1 ? "md:text-right" : ""}>
              {/* <span aria-hidden="true" className="story-number block font-oswald text-8xl font-bold text-amber-400/40">
                0{i + 1}
              </span> */}

              <h3
                aria-label={chapter.title}
                className="font-oswald text-3xl font-bold uppercase text-primary sm:text-4xl md:text-5xl"
              >
                {chapter.title}
              </h3>


              <p
                className={`story-body mt-6 max-w-[48ch] text-md leading-loose text-slate-700 lg:text-xl ${
                  i === 1 ? "md:ml-auto" : ""
                }`}
              >
                {chapter.body.split(" ").map((word, n) => (
                  <Fragment key={n}>
                    <span className="story-text">{word}</span>{" "}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
