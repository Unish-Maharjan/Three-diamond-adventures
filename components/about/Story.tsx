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
    title: "Born in the heart of Nepal.",
    body: "From winding trails through remote villages to the quiet grandeur of the Himalayas, Nepal has a way of leaving a lasting impression. Its landscapes, traditions and people are what inspire us, shaping the journeys we create and the stories we share.",
    image: "/about/ourstory/story-2.jfif",
    alt: "Traditional Nepalese stone mountain village along a misty stone-paved trail",
    position: "object-center",
  },
  {
    title: "A journey worth sharing.",
    body: "Our love for the mountains grew into a mission to help others experience them firsthand. Through thoughtfully planned treks, local knowledge and genuine hospitality, we bring travellers closer to the trails, communities and moments that make Nepal truly special.",
    image: "/about/ourstory/story-1.jfif",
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
      className="w-full overflow-x-clip bg-white px-[5%] pb-16 sm:pb-20 md:pb-28"
    >
      <SectionHeading id="our-story-heading" title="Our Story" />

      <div className="mt-20 flex flex-col gap-20 md:mt-30 md:gap-32">
        {chapters.map((chapter, i) => (
          <div key={chapter.title} className="story-row grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            {/* Image */}
            <div
              className={`story-media relative aspect-4/5 max-h-140 w-full overflow-hidden bg-slate-100 ${
                i % 2 ? "md:order-2" : ""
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
            <div>
              {/* <span aria-hidden="true" className="story-number block font-oswald text-8xl font-bold text-amber-400/40">
                0{i + 1}
              </span> */}

              <h3
                aria-label={chapter.title}
                className="font-oswald text-3xl font-bold uppercase text-primary sm:text-4xl md:text-5xl"
              >
                {chapter.title}
              </h3>


              <p className="story-body mt-6 max-w-[54ch] text-base leading-loose text-slate-700 lg:text-lg">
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
