"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Edit your intro text here
const text =
  "Founded on the belief that every Himalayan journey should honor the land and its people, Three Diamond Adventures pairs deep local expertise with thoughtful expedition craft. We guide travelers from timeless mountain villages to high-altitude passes, creating meaningful adventures built to stay with you forever.";

export default function Intro() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(sectionRef);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Label and line appear
        gsap.from(".intro-label", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        });

        // Words light up as you scroll
        gsap.fromTo(
          ".intro-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "center 55%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-intro-heading"
      className="relative z-30 -mt-10 w-full px-[5%] pb-20 text-center sm:pb-24 md:-mt-16 md:pb-20 lg:-mt-28"
    >
      <h2
        id="about-intro-heading"
        className="intro-label font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl md:text-5xl"
      >
        Our Story
      </h2>

      <p className="mx-auto mt-8 max-w-[44ch] font-sans text-xl leading-relaxed text-slate-800 sm:text-2xl lg:text-3xl">
        {text.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="intro-word">{word}</span>{" "}
          </Fragment>
        ))}
      </p>
    </section>
  );
}