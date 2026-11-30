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

      // Reveal animations on tablet/desktop only (disabled on mobile view)
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const root = sectionRef.current;
        if (!root) return;

        const isBelow = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.85;

        root.querySelectorAll(".team-group").forEach((group) => {
          // Heading rises into view
          const title = group.querySelector(".team-title");
          if (title && isBelow(title)) {
            gsap.from(title, {
              yPercent: 110,
              duration: 0.9,
              ease: "power4.out",
              scrollTrigger: { trigger: title.parentElement, start: "top 85%", once: true },
            });
          }

          // A mountain-shaped curtain drops away from each photo, one after another
          group.querySelectorAll(".team-card").forEach((card, index) => {
            const curtain = card.querySelector(".team-curtain");
            if (!curtain || !isBelow(card)) return;
            gsap.fromTo(
              curtain,
              { autoAlpha: 1, yPercent: 0 },
              {
                yPercent: 101,
                duration: 1.2,
                delay: (index % 4) * 0.12,
                ease: "power3.inOut",
                scrollTrigger: { trigger: card, start: "top 85%", once: true },
              },
            );
          });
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