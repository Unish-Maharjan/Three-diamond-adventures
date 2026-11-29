"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// move = where the cloud goes on scroll, drift = gentle floating in px
const clouds = [
  {
    id: "cloud-left",
    src: "/about/cloud6.webp",
    box: "-left-[18%] bottom-6 w-[72%] sm:-left-[14%] sm:bottom-8 sm:w-[60%] lg:w-[52%]",
    image: "brightness-125",
    move: { xPercent: -20, yPercent: -6 },
    drift: 35,
    seconds: 8,
  },
  {
    id: "cloud-right",
    src: "/about/cloud6.webp",
    box: "-right-[18%] bottom-6 w-[72%] sm:-right-[14%] sm:bottom-8 sm:w-[60%] lg:w-[52%]",
    image: "-scale-x-100 brightness-125",
    move: { xPercent: 20, yPercent: -6 },
    drift: -35,
    seconds: 10,
  },
  {
    id: "cloud-center",
    src: "/about/cloud-bridge.webp",
    box: "left-[12%] bottom-0 w-[76%] sm:left-[18%] sm:w-[64%] lg:left-[22%] lg:w-[56%]",
    image: "brightness-110",
    move: { scale: 1.2, yPercent: -8 },
    drift: 20,
    seconds: 6,
  },
];

export default function CloudBridge() {
  const bridgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(bridgeRef);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On scroll: side clouds part like a curtain, center cloud swells
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: bridgeRef.current, start: 0, end: "bottom top", scrub: 1 },
        });

        clouds.forEach(({ id, move, drift, seconds }) => {
          scroll.fromTo(`.${id}`, { yPercent: 6 }, { ...move, transformOrigin: "bottom" }, 0);

          // Always floating
          gsap.fromTo(
            `.${id} > div`,
            { x: -drift },
            { x: drift, duration: seconds, ease: "sine.inOut", repeat: -1, yoyo: true },
          );
        });
      });
    },
    { scope: bridgeRef },
  );

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="pointer-events-none relative z-20 -mt-46 h-72 w-full select-none overflow-x-clip sm:-mt-58 sm:h-88 md:-mt-70 md:h-102 lg:-mt-60 lg:h-112"
    >
      <div className="relative h-full w-full [mask-image:linear-gradient(to_bottom,black_65%,transparent_98%)]">
        {clouds.map(({ id, src, box, image }) => (
          <div key={id} className={`${id} absolute aspect-video will-change-transform ${box}`}>
            <div className="relative h-full w-full">
              <Image
                src={src}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 56vw, 76vw"
                className={`object-contain object-bottom saturate-0 blur-[1px] ${image}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}