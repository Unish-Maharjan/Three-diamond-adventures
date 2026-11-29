"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import Button from "../ui/Button";

const slides = [
  {
    image: "/home/hero/hero.png",
    alt: "Snow-covered Himalayan peaks beneath a clear mountain sky",
    title: "Manaslu Circuit Trek",
    description:
      "Cross remote mountain villages, ancient trails, and dramatic Himalayan passes on a journey around the magnificent Manaslu.",
  },
  {
    image: "/home/hero/hero-1.jpg",
    alt: "A trekker taking in the vast Himalayan mountain range",
    title: "Annapurna Base Camp Trek",
    description:
      "Follow the trail into the heart of the Annapurna range, surrounded by towering peaks and unforgettable mountain scenery.",
  },
  {
    image: "/home/hero/hero-2.jpg",
    alt: "A dramatic Himalayan summit rising above the trail",
    title: "Everest Base Camp Trek",
    description:
      "Journey through Sherpa villages, legendary trails, and breathtaking high-altitude landscapes toward the foot of the world's highest mountain.",
  },
  {
    image: "/home/hero/hero-3.jpg",
    alt: "The Himalayan mountains along the Mardi Himal trekking trail",
    title: "Mardi Himal Trek",
    description:
      "Discover quiet forest trails, alpine ridges, and remarkable close-up views of the Annapurna mountains on the way to Mardi Himal.",
  },
];

// Shared by the text and the controls so their edges line up.
const container = "mx-auto w-full max-w-[1920px] px-[5%]";

const arrowButton =
  "flex size-10 items-center justify-center rounded-full border border-white/45 bg-black/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white";

function CarouselControls({ activeIndex }: { activeIndex: number }) {
  const swiper = useSwiper();

  return (
    <div className="absolute inset-x-0 bottom-6 z-20 text-white sm:bottom-10">
      <div className={`${container} flex items-center justify-end gap-5`}>
        {/* Dots (hidden on mobile) */}
        <div
          role="group"
          aria-label="Choose a hero slide"
          className="hidden items-center gap-2 sm:flex"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => swiper.slideToLoop(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                activeIndex === index
                  ? "w-9 bg-white"
                  : "w-4 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <span className="text-xs text-white/85 tabular-nums">
          0{activeIndex + 1}{" "}
          <span className="text-white/45">/ 0{slides.length}</span>
        </span>

        {/* Arrows */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => swiper.slidePrev()}
            aria-label="Previous hero slide"
            className={arrowButton}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => swiper.slideNext()}
            aria-label="Next hero slide"
            className={arrowButton}
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-label="Discover Nepal"
      className="relative isolate h-svh min-h-155 w-full overflow-hidden bg-slate-900 text-white"
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 6500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={900}
        loop
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            {/* Background image */}
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              preload={index === 0}
              sizes="100vw"
              className="object-cover"
            />

            {/* Dark shading: left side, then bottom */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-slate-950/80
               via-slate-950/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-slate-950/60 
              to-transparent to-20%"
            />

            {/* Text */}
            <div
              className={`${container} relative flex h-full flex-col justify-end pb-28 sm:pb-32`}
            >
              <div className="max-w-2xl">
                <h1 className="max-w-xl text-4xl leading-tight font-semibold tracking-tight text-balance uppercase drop-shadow-md sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                  {slide.description}
                </p>
                <Button href="#featured-trips-heading" className="mt-10">
                  Explore Treks
                </Button>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <CarouselControls activeIndex={activeIndex} />
      </Swiper>
    </section>
  );
}
