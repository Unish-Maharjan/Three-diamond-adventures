"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CloudBridge() {
  const bridgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cloud-side-left",
          { yPercent: 6, xPercent: -2 },
          {
            yPercent: -6,
            xPercent: 1,
            ease: "none",
            scrollTrigger: {
              trigger: bridgeRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          ".cloud-side-right",
          { yPercent: 6, xPercent: 2 },
          {
            yPercent: -6,
            xPercent: -1,
            ease: "none",
            scrollTrigger: {
              trigger: bridgeRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          ".cloud-center-low",
          { yPercent: 8 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: bridgeRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: bridgeRef },
  );

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="pointer-events-none relative z-20 -mt-46 h-[290px] w-full select-none 
      sm:-mt-58 sm:h-[350px] md:-mt-70 md:h-[410px] lg:-mt-[240px] lg:h-[450px]"
    >
      {/* Tall masked wrapper contains full cloud puffs so tops stay crisp while bottoms dissolve to 0% alpha */}
      <div className="relative h-full w-full 
      [mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)]
       [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_68%,transparent_98%)]">
        {/* Left billowing cloud bank framing the mountain valley */}
        <div className="cloud-side-left absolute -left-[18%] bottom-6 aspect-[16/9] w-[72%] -rotate-2 sm:-left-[14%] sm:bottom-8 sm:w-[60%] lg:w-[52%] will-change-transform">
          <Image
            src="/about/cloud6.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 72vw"
            className="object-contain object-bottom saturate-0 brightness-125"
          />
        </div>

        {/* Right billowing cloud bank mirrored to frame the valley symmetrically */}
        <div className="cloud-side-right absolute -right-[18%] bottom-6 aspect-[16/9] w-[72%] rotate-2 sm:-right-[14%] sm:bottom-8 sm:w-[60%] lg:w-[52%] will-change-transform">
          <Image
            src="/about/cloud6.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 72vw"
            className="scale-x-[-1] object-contain object-bottom saturate-0 brightness-125"
          />
        </div>

        {/* Low central mist connecting both banks below the Hero headline */}
        <div className="cloud-center-low absolute left-1/2 bottom-0 aspect-[16/9] w-[76%] -translate-x-1/2 sm:w-[64%] lg:w-[56%] will-change-transform">
          <Image
            src="/about/cloud-bridge.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 56vw, 76vw"
            className="object-contain object-bottom saturate-0 brightness-110"
          />
        </div>
      </div>
    </div>
  );
}
