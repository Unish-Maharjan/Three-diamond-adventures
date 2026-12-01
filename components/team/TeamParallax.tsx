"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TeamParallax({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const root = sectionRef.current;
        if (!root) return;

        // Links one animation to the scroll position
        const drift = (target: Element, trigger: Element, from: gsap.TweenVars, to: gsap.TweenVars) =>
          gsap.fromTo(target, from, {
            ...to,
            ease: "none",
            scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });

        root.querySelectorAll(".team-group").forEach((group) => {
          // Giant background word slides sideways
          const watermark = group.querySelector(".team-watermark");
          if (watermark) drift(watermark, group, { xPercent: 10 }, { xPercent: -10 });
        });

        // Photo parallax
        root.querySelectorAll(".team-parallax-image").forEach((image) => {
          drift(image, image.parentElement ?? image, { yPercent: -5 }, { yPercent: 5 });
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Team"
      className="w-full overflow-x-clip bg-white py-14 sm:py-16 lg:py-20"
    >
      {children}
    </section>
  );
}