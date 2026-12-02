"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Edit your text here
const text =
  '"Some journeys take you farther than places, they bring you closer to yourself."';
  
// Eased fade: white -> soft sky blue -> clear
const stops = `
  rgb(255 255 255 / 1) 0%, rgb(242 246 252 / 0.97) 10%, rgb(228 238 248 / 0.9) 20%,
  rgb(214 230 244 / 0.78) 30%, rgb(201 221 241 / 0.65) 40%, rgb(188 212 238 / 0.5) 50%,
  rgb(174 204 234 / 0.35) 60%, rgb(160 196 230 / 0.22) 70%, rgb(147 187 227 / 0.1) 80%,
  rgb(134 178 224 / 0.03) 90%, rgb(120 170 220 / 0) 100%
`;

// Blue glow behind the quote. 3 37 76 is the section color (#03254c).
const mobileGlow = `radial-gradient(ellipse 115% 55% at 65% 38%,
  rgb(3 37 76 / 0.8) 0%, rgb(5 52 100 / 0.52) 50%, rgb(12 90 152 / 0.18) 72%, rgb(16 104 170 / 0) 90%)`;

const desktopGlow = `
  radial-gradient(ellipse 42% 55% at 76% 54%,
    rgb(3 37 76 / 0.5) 0%, rgb(3 37 76 / 0.3) 50%, rgb(3 37 76 / 0) 100%),
  linear-gradient(to left,
    rgb(3 37 76 / 0.86) 0%, rgb(3 43 87 / 0.76) 18%, rgb(5 56 106 / 0.58) 34%,
    rgb(8 75 134 / 0.34) 50%, rgb(12 92 156 / 0.14) 64%, rgb(16 104 170 / 0) 78%)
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

        // 2. Entrance: hiker, quote mark, then words
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", once: true },
        });
        intro
          .from(".vision-hiker", { x: -120, opacity: 0, duration: 1.4 })
          .from(".vision-quote-mark", { y: 12, opacity: 0, duration: 0.6 }, 0.25)
          .fromTo(
            ".vision-word",
            { y: 14, opacity: 0, filter: "blur(8px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, stagger: 0.04 },
            0.35,
          );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Vision"
      className="relative flex min-h-[660px] w-full flex-col overflow-hidden bg-[#03254c] text-white md:min-h-[840px] lg:min-h-[800px]"
    >
      {/* Mountain */}
      <div className="vision-mountain absolute inset-x-0 -inset-y-[10%] will-change-transform">
        <Image
          src="/about/ourvision/mountain.webp"
          alt="Snow-capped Himalayan peaks beneath a deep blue sky"
          fill
          sizes="100vw"
          className="object-cover object-[center_46%]"
        />
      </div>

      {/* Blue glow behind the quote */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{ background: mobileGlow }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: desktopGlow }}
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
          src="/about/ourvision/hiker.webp"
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

      {/* Quote */}
      <div className="relative flex flex-1 flex-col items-end px-[6%] pt-40 text-right md:justify-center md:pt-0">
        <blockquote className="max-w-xl lg:max-w-2xl">
          <p className="font-oswald text-2xl font-medium leading-[1.3] tracking-wide text-white drop-shadow-[0_2px_12px_rgba(2,18,40,0.45)] sm:text-4xl lg:text-[42px]">
            {text.split(" ").map((word, i, arr) => (
              <Fragment key={i}>
                <span className="vision-word inline-block">{word}</span>
                {i < arr.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </p>
        </blockquote>
      </div>
    </section>
  );
}