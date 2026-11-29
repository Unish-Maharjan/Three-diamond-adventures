"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MOUNTAIN_PATHS } from "@/components/ui/mountainPaths";
import TrustCounter from "./TrustCounter";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STROKE_DRAW_COLOR = "#000000";
const FILL_FINAL_COLOR = "#013F77";

export default function CompanyInformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useGSAP(
    () => {
      const paths = pathRefs.current.filter(
        (el): el is SVGPathElement => el !== null,
      );
      if (!paths.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(paths, {
          fill: FILL_FINAL_COLOR,
          fillOpacity: 1,
          stroke: FILL_FINAL_COLOR,
          opacity: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        paths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: len,
            strokeDashoffset: len,
            fill: FILL_FINAL_COLOR,
            fillOpacity: 0,
            stroke: STROKE_DRAW_COLOR,
            opacity: 1,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        tl.to(paths, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power2.inOut",
        }).to(
          paths,
          {
            fill: FILL_FINAL_COLOR,
            fillOpacity: 1,
            stroke: FILL_FINAL_COLOR,
            duration: 0.5,
            ease: "power2.out",
          },
          1.75,
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="About the Company and Key Achievements"
      className="w-full bg-white pt-14 pb-16 sm:pt-24 sm:pb-28 md:pt-20 md:pb-25
       px-[5%]"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Mountain Panorama SVG Drawing */}
        <div className="mb-8 sm:mb-10 md:mb-12 flex w-full max-w-[300px] sm:max-w-[380px] md:max-w-[440px] items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 600 300"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Three Diamond Adventures Himalayan Mountain Panorama"
            className="h-auto w-full"
          >
            <g transform="translate(0,300) scale(0.1,-0.1)">
              {MOUNTAIN_PATHS.map((d, idx) => (
                <path
                  key={idx}
                  ref={(el) => {
                    pathRefs.current[idx] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke={STROKE_DRAW_COLOR}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Editorial Statement */}
        <p className="font-serif text-slate-700 text-base sm:text-lg md:text-xl lg:text-[21px] leading-relaxed sm:leading-[1.9] md:leading-[2] font-normal tracking-normal">
          Founded on a passion for exploration, a deep respect for the Himalayas, and a wealth of mountaineering expertise, Three Diamond Adventures is built on a spirit of perseverance and discovery. With a commitment to pushing boundaries and creating meaningful experiences, we inspire adventurers to challenge themselves, embrace the unknown, and discover their true potential.
        </p>
      </div>
      {/* Trust Counter Section */}
      <div className="max-w-5xl mx-auto mt-10 sm:mt-15 md:mt-14 pt-10 sm:pt-10">
        <TrustCounter />
      </div>
    </section>
  );
}
