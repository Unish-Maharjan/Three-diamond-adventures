"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const primaryTitle = "Rooted in Nepal,";
const accentTitle = "built for high peaks.";

// Eased fade: white -> soft sky blue -> clear
const mist = `linear-gradient(to top,
  rgb(255 255 255 / 1) 0%, rgb(242 246 252 / 0.97) 10%, rgb(228 238 248 / 0.9) 20%,
  rgb(214 230 244 / 0.78) 30%, rgb(201 221 241 / 0.65) 40%, rgb(188 212 238 / 0.5) 50%,
  rgb(174 204 234 / 0.35) 60%, rgb(160 196 230 / 0.22) 70%, rgb(147 187 227 / 0.1) 80%,
  rgb(134 178 224 / 0.03) 90%, rgb(120 170 220 / 0) 100%)`;

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(container);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On load: camera pulls back, words rise one by one
        gsap.from(".hero-zoom", { scale: 1.25, duration: 2.4, ease: "power3.out" });
        gsap.from(".hero-word", {
          yPercent: 120,
          rotate: 8,
          duration: 1,
          stagger: 0.1,
          delay: 0.4,
          ease: "power4.out",
        });

        // On scroll: mountain lags behind, headline sinks into the clouds
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: container.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          })
          .to(".hero-bg", { yPercent: 18 }, 0)
          .to(".hero-copy", { y: 180, scale: 0.9, opacity: 0 }, 0);
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-label="About Three Diamond Adventures"
      className="relative h-svh min-h-155 max-h-230 w-full overflow-hidden bg-white text-white"
    >
      {/* Background */}
      <div className="hero-bg absolute inset-0">
        <div className="hero-zoom absolute inset-0">
          <Image
            src="/about/about.webp"
            alt="Snow-capped Himalayan mountain range under a deep teal morning sky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/25 to-transparent to-50%" />
      </div>

      {/* Bottom blend into white */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-44 sm:h-52 md:h-60" style={{ background: mist }} />

      {/* Headline: z-10 keeps it behind the clouds (z-20) */}
      <div className="hero-copy relative z-10 flex h-full items-end justify-center px-[5%] pb-48 text-center sm:pb-56 lg:pb-60">
        <h1
          aria-label={`${primaryTitle} ${accentTitle}`}
          className="max-w-[20ch] font-oswald text-4xl font-bold leading-[0.98] tracking-tight
           drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[60px]"
        >
          <span aria-hidden="true" className="block uppercase">
            {primaryTitle.split(" ").map((word, i) => (
              <Fragment key={`primary-${i}`}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span className="hero-word inline-block">{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </span>
          <span aria-hidden="true" className="mt-1 block uppercase">
            {accentTitle.split(" ").map((word, i) => (
              <Fragment key={`accent-${i}`}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span className="hero-word inline-block">{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </span>
        </h1>
      </div>
    </section>
  );
}
