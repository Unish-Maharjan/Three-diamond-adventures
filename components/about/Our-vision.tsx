"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Edit your text here
const title = "Our Vision";
const text =
  "To inspire people to explore the breathtaking beauty of Nepal through unforgettable trekking and adventure experiences, while promoting responsible and sustainable travel.";

// Eased fade: white -> soft sky blue -> clear
const stops = `
  rgb(255 255 255 / 1) 0%, rgb(242 246 252 / 0.97) 10%, rgb(228 238 248 / 0.9) 20%,
  rgb(214 230 244 / 0.78) 30%, rgb(201 221 241 / 0.65) 40%, rgb(188 212 238 / 0.5) 50%,
  rgb(174 204 234 / 0.35) 60%, rgb(160 196 230 / 0.22) 70%, rgb(147 187 227 / 0.1) 80%,
  rgb(134 178 224 / 0.03) 90%, rgb(120 170 220 / 0) 100%
`;

export default function OurVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(sectionRef);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Scroll: mountain zooms out while the hiker rises (depth effect)
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        scroll
          .fromTo(".vision-mountain", { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1 }, 0)
          .fromTo(".vision-hiker", { yPercent: 8 }, { yPercent: -4 }, 0);

        // 2. Entrance: hiker, letters, line, then words
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", once: true },
        });
        intro
          .from(".vision-hiker", { x: -120, opacity: 0, duration: 1.4 })
          .from(".vision-letter", { yPercent: 110, rotate: 12, duration: 0.8, stagger: 0.05 }, 0.2)
          .from(".vision-line", { scaleX: 0, duration: 0.8 }, "-=0.4")
          .fromTo(
            ".vision-word",
            { y: 14, opacity: 0, filter: "blur(8px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, stagger: 0.03 },
            "-=0.5",
          );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-vision-heading"
      className="relative flex min-h-[660px] w-full flex-col overflow-hidden bg-[#03254c] text-white md:min-h-[840px] lg:min-h-[800px]"
    >
      {/* Mountain */}
      <div className="vision-mountain absolute inset-x-0 -inset-y-[10%] will-change-transform">
        <Image
          src="/about/ourvision/mountain.png"
          alt="Snow-capped Himalayan peaks beneath a deep blue sky"
          fill
          sizes="100vw"
          className="object-cover object-[center_46%]"
        />
      </div>

      {/* Dark glow behind the text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 
        bg-[radial-gradient(ellipse_100%_40%_at_50%_35%,rgb(2_18_40/0.8),transparent)] 
        md:bg-[radial-gradient(ellipse_60%_60%_at_85%_50%,rgb(2_18_40/0.85),rgb(2_18_40/0.5)_50%,transparent)]"
      />

      {/* Top blend (behind the hiker, so he stays sharp) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/4"
        style={{ background: `linear-gradient(to bottom, ${stops})` }}
      />

      {/* Hiker */}
      <div className="vision-hiker pointer-events-none absolute inset-x-0 -bottom-[6%] h-[112%] will-change-transform">
        <Image
          src="/about/ourvision/hiker.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[20%_82%] sm:object-[20%_78%]"
        />
      </div>

      {/* Bottom blend */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/4"
        style={{ background: `linear-gradient(to top, ${stops})` }}
      />

      {/* Text */}
      <div className="relative flex flex-1 flex-col items-end px-[6%] pt-44 text-right md:justify-center md:pt-0">
        <h1
          id="our-vision-heading"
          aria-label={title}
          className="font-oswald text-5xl font-bold sm:text-7xl lg:text-8xl"
        >
          <span aria-hidden="true" className="flex overflow-hidden py-1">
            {title.split("").map((letter, i) => (
              <span key={i} className="vision-letter inline-block whitespace-pre">
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="mt-5 max-w-md text-base font-medium leading-relaxed lg:text-xl">
          {text.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span className="vision-word inline-block">{word}</span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}