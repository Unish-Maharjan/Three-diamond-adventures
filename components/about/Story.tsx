"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  id: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  objectPosition: string;
  imageSide: "right" | "left";
}

const chapters: StoryChapter[] = [
  {
    id: "our-story",
    title: "Where our journey began.",
    body: "Nepal is more than a destination. It is a land of towering peaks, ancient trails, vibrant cultures and stories that have travelled through generations. Inspired by the spirit of these mountains, we bring people closer to the experiences that make Nepal unforgettable.",
    image: "/about/ourstory/story-2.jfif",
    alt: "Traditional Nepalese stone mountain village along a misty stone-paved trail",
    objectPosition: "object-center",
    imageSide: "left",
  },
  {
    id: "our-purpose",
    title: "Shared with the world.",
    body: "What started with a passion for exploration grew into a desire to share the beauty, culture and adventure of Nepal with the world. We believe every journey should be more than just a trip — it should be an experience worth remembering.",
    image: "/about/ourstory/story-1.jfif",
    alt: "Trekkers hiking a high-altitude ridge trail toward snow-capped peaks in Nepal",
    objectPosition: "object-[42%_center]",
    imageSide: "right",
  },
];

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>(".story-row");

        rows.forEach((row) => {
          const media = row.querySelector(".story-media");
          const parallaxImg = row.querySelector(".story-parallax-img");
          const copyItems = row.querySelectorAll(".story-copy-item");

          if (media) {
            gsap.from(media, {
              y: 32,
              opacity: 0,
              duration: 1.0,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                once: true,
              },
            });
          }

          if (parallaxImg) {
            gsap.fromTo(
              parallaxImg,
              { yPercent: -8 },
              {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }

          if (copyItems.length) {
            gsap.from(copyItems, {
              y: 22,
              opacity: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                once: true,
              },
            });
          }
        });
      });

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>(".story-row");

        rows.forEach((row) => {
          const copyWrap = row.querySelector(".story-copy-parallax");
          if (copyWrap) {
            gsap.fromTo(
              copyWrap,
              { y: 28 },
              {
                y: -28,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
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
      className="w-full overflow-x-clip bg-white pb-16 sm:pb-20 md:pb-28"
    >
      <div className="mx-auto max-w-[1920px] px-[5%]">
        <SectionHeading
          id="our-story-heading"
          title="Our Story"/>

        <div className="flex flex-col mt-30 gap-20 sm:gap-24 md:gap-32 lg:gap-36">
          {chapters.map((chapter, idx) => {
            const isImageRight = chapter.imageSide === "right";
            const headingId = `${chapter.id}-heading`;

            return (
              <div
                key={chapter.id}
                className="story-row grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24"
              >
                {/* Image stacked first on mobile; alternates left -> right -> left on md+ */}
                <div
                  className={`story-media w-full ${
                    isImageRight ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/5] max-h-[500px] w-full overflow-hidden rounded-[4px] bg-slate-100 sm:max-h-[560px] lg:max-h-[620px]">
                    <div className="story-parallax-img absolute inset-x-0 -top-[10%] h-[120%] w-full will-change-transform">
                      <Image
                        src={chapter.image}
                        alt={chapter.alt}
                        fill
                        priority={idx === 0}
                        sizes="(min-width: 1024px) 44vw, (min-width: 768px) 46vw, 90vw"
                        className={`object-cover ${chapter.objectPosition} transition-transform duration-700 ease-out hover:scale-[1.03]`}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent"
                    />
                  </div>
                </div>

                {/* Storytelling copy vertically centered; alternates right -> left -> right on md+ */}
                <div
                  className={`story-copy-parallax flex flex-col justify-center ${
                    isImageRight ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <h3
                    id={headingId}
                    className="story-copy-item font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl md:text-5xl"
                  >
                    {chapter.title}
                  </h3>

                  <p className="story-copy-item mt-6 max-w-[54ch] font-sans text-base leading-[1.85] text-slate-600 sm:mt-7 sm:text-[17px]">
                    {chapter.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
