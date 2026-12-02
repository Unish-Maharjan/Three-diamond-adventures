"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

const GOLD_COLOR = "#FCBF01";
const WHITE_COLOR = "#FFFFFF";

const STAR_PATHS = [
  "M 636.5,201 C 648,246 668,269 711,284.5 C 668,300 648,323 636.5,368 C 625,323 605,300 562,284.5 C 605,269 625,246 636.5,201 Z",
  "M 468,304 C 476,335 489,351 517,361.5 C 489,372 476,388 468,419 C 460,388 447,372 419,361.5 C 447,351 460,335 468,304 Z",
  "M 806,304 C 814,335 827,351 855,362 C 827,373 814,389 806,420 C 798,389 785,373 757,362 C 785,351 798,335 806,304 Z",
];

const ARC_PATHS = [
  "M 432,161 A 404.5,404.5 0 0,0 227,566",
  "M 822,161 A 404.5,404.5 0 0,1 1027,566",
];

const MOUNTAIN_PATHS = [
  "M 96,728 C 155,698 205,662 246,618 C 262,601 276,603 292,608 C 328,572 368,532 409,491 L 452,530 L 468,526 L 486,545 C 514,515 536,488 545,485 L 556,492 C 584,462 612,432 637,404 C 662,428 688,448 704,464 L 720,495 L 736,493 L 782,546 L 861,482 C 892,510 924,540 946,574 C 962,580 972,598 984,613 C 1002,608 1018,610 1034,625 C 1072,662 1114,696 1160,728 C 1105,714 1048,690 996,658 C 982,638 966,626 948,618 L 940,592 L 920,584 L 912,562 L 866,512 L 856,558 L 878,574 L 866,594 C 886,598 902,612 894,628 C 924,656 958,682 994,700 L 970,702 C 1012,714 1048,722 1084,728 C 1004,732 924,724 846,742 C 822,748 802,756 788,758 C 812,746 838,738 862,734 C 816,722 764,718 710,720 C 666,722 622,716 578,720 C 534,724 490,718 446,720 C 404,722 362,728 322,736 C 374,714 434,702 496,702 C 534,702 568,704 594,702 L 596,674 L 594,644 L 586,634 C 578,630 578,614 584,602 C 582,592 590,584 598,588 L 604,580 L 616,576 C 624,572 634,576 636,586 L 634,596 L 642,610 L 646,612 C 650,612 652,618 648,622 L 648,676 L 664,666 L 678,644 C 688,636 698,634 706,626 L 708,608 L 732,592 L 738,582 L 730,568 L 764,558 C 740,536 718,516 704,506 L 716,542 C 694,522 684,498 678,472 L 637,432 L 614,492 L 589,524 L 628,502 L 644,518 C 596,554 548,598 504,644 L 468,650 C 496,618 522,586 544,556 C 476,600 406,646 334,688 C 378,642 426,594 474,548 L 452,532 L 434,538 L 410,516 L 402,554 L 410,564 L 388,576 L 386,594 L 320,628 L 344,584 C 316,612 284,640 248,664 C 198,694 148,714 96,728 Z M 628,622 L 628,690 L 642,680 L 642,622 L 634,622 L 628,616 Z M 608,656 L 604,698 L 616,696 L 618,656 Z M 532,542 L 548,510 L 548,528 L 574,506 L 546,542 Z M 348,600 L 376,548 L 368,574 Z M 232,660 C 248,642 264,628 286,622 C 272,640 254,652 232,660 Z M 754,580 L 774,576 C 784,594 796,612 812,626 C 794,634 776,620 762,602 Z M 800,588 L 832,530 L 814,578 L 804,596 Z M 852,622 L 862,598 L 872,612 Z M 730,612 C 748,620 770,636 792,654 L 776,678 L 866,682 L 868,658 L 876,646 L 958,704 L 876,720 L 792,704 L 722,698 L 630,702 L 688,676 L 704,660 L 728,652 Z M 824,646 L 836,664 L 858,638 L 860,662 L 840,670 L 820,670 Z M 998,630 C 1022,630 1044,648 1062,676 C 1036,672 1014,656 998,630 Z",
  "M 188,722 C 242,684 302,644 383,629 C 368,638 360,648 366,658 C 340,650 314,666 296,690 C 260,692 224,708 188,722 Z",
];

export default function MountainPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const assetsReadyRef = useRef(false);
  const timelineDoneRef = useRef(false);
  const exitingRef = useRef(false);
  const finalizedRef = useRef(false);
  const counterRef = useRef({ value: 0 });

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const handleEnter = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    document.body.style.overflow = "";

    if (overlayRef.current) {
      overlayRef.current.style.pointerEvents = "none";
    }
    if (typeof document !== "undefined") {
      document.documentElement.dataset.ready = "true";
    }
    window.dispatchEvent(new Event("app:ready"));

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
      },
    });

    if (contentRef.current) {
      tl.to(contentRef.current, {
        opacity: 0,
        y: -8,
        duration: 0.25,
        ease: "power2.in",
      });
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.inOut",
        },
        "-=0.1",
      );
    }
  }, []);

  const tryFinalize = useCallback(() => {
    if (
      !timelineDoneRef.current ||
      !assetsReadyRef.current ||
      exitingRef.current ||
      finalizedRef.current
    ) {
      return;
    }

    finalizedRef.current = true;

    gsap.to(counterRef.current, {
      value: 100,
      duration: 0.2,
      ease: "power1.out",
      onUpdate: () => {
        setProgress(Math.round(counterRef.current.value));
      },
      onComplete: () => {
        setProgress(100);
        if (!exitingRef.current) {
          handleEnter();
        }
      },
    });
  }, [handleEnter]);

  useEffect(() => {
    if (document.readyState !== "loading") {
      assetsReadyRef.current = true;
      tryFinalize();
      return;
    }

    const markReady = () => {
      if (assetsReadyRef.current) return;
      assetsReadyRef.current = true;
      tryFinalize();
    };

    document.addEventListener("DOMContentLoaded", markReady, { once: true });
    return () => document.removeEventListener("DOMContentLoaded", markReady);
  }, [tryFinalize]);

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const arcs = gsap.utils.toArray<SVGPathElement>(".logo-arc");
      const mountains = gsap.utils.toArray<SVGPathElement>(".logo-mountain");
      const stars = gsap.utils.toArray<SVGPathElement>(".logo-star");
      const estd = gsap.utils.toArray<SVGTextElement>(".logo-estd");
      const texts = gsap.utils.toArray<SVGTextElement>(".logo-text");

      if (reducedMotion) {
        gsap.set([...arcs, ...mountains, ...stars, ...estd, ...texts], {
          opacity: 1,
          strokeDashoffset: 0,
          fillOpacity: 1,
          scale: 1,
          rotate: 0,
          y: 0,
        });
        timelineDoneRef.current = true;
        assetsReadyRef.current = true;
        finalizedRef.current = true;
        setProgress(100);
        handleEnter();
        return;
      }

      arcs.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      mountains.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          stroke: GOLD_COLOR,
          strokeWidth: 4,
          strokeOpacity: 1,
          fill: WHITE_COLOR,
          fillOpacity: 0,
          opacity: 1,
        });
      });

      gsap.set(estd, {
        opacity: 0,
        scale: 0.92,
        transformBox: "fill-box",
        transformOrigin: "center center",
      });

      gsap.set(stars, {
        opacity: 0,
        scale: 0,
        rotate: -45,
        transformBox: "fill-box",
        transformOrigin: "center center",
      });

      gsap.set(texts, {
        opacity: 0,
        y: 18,
      });

      const tl = gsap.timeline({
        onUpdate: () => {
          const p = tl.progress();
          const next = assetsReadyRef.current
            ? Math.round(100 * p)
            : Math.min(Math.round(96 * p), 92);
          if (next > counterRef.current.value) {
            counterRef.current.value = next;
            setProgress(next);
          }
        },
        onComplete: () => {
          timelineDoneRef.current = true;
          tryFinalize();
        },
      });

      tl.to(
        mountains,
        {
          strokeDashoffset: 0,
          duration: 0.85,
          ease: "power2.inOut",
        },
        0,
      )
        .to(
          arcs,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: "power2.inOut",
          },
          0.1,
        )
        .to(
          estd,
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "power2.out",
          },
          0.5,
        )
        .to(
          mountains,
          {
            fillOpacity: 1,
            strokeOpacity: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          0.6,
        )
        .to(
          stars,
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: "back.out(1.7)",
          },
          0.65,
        )
        .to(
          texts,
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.8,
        );
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [visible, tryFinalize, handleEnter]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Preparing your journey"
      data-lenis-prevent="true"
      data-lenis-prevent-touch="true"
      className="site-preloader fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden bg-primary px-4 sm:px-6 select-none"
    >
      <div
        ref={contentRef}
        className="my-auto flex w-full max-w-3xl flex-col items-center justify-center text-center"
      >
        {/* Animated Three Diamond Adventures Logo SVG */}
        <div className="relative flex w-80 shrink-0 items-center justify-center sm:w-[440px] md:w-[520px] lg:w-[580px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1254 1254"
            role="img"
            aria-label="Three Diamond Adventures Pvt Ltd"
            className="pointer-events-none block h-auto max-h-[72vh] w-full"
          >
            <defs>
              <filter
                id="preloader-logo-shadow"
                x="-10%"
                y="-10%"
                width="120%"
                height="120%"
              >
                <feDropShadow
                  dx="0"
                  dy="1"
                  stdDeviation="1.4"
                  floodColor="#000000"
                  floodOpacity="0.38"
                />
              </filter>

              <path
                id="preloader-estd-arc"
                d="M 340,248 A 392,392 0 0,1 914,248"
                fill="none"
              />
            </defs>

            <g id="preloader-arc-and-estd" fill={GOLD_COLOR}>
              {ARC_PATHS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke={GOLD_COLOR}
                  strokeWidth={18}
                  strokeLinecap="butt"
                  className="logo-arc"
                  style={{ opacity: 0 }}
                />
              ))}

              <text
                fontFamily="'Montserrat', 'Nunito', 'Arial Rounded MT Bold', 'Helvetica Neue', Arial, sans-serif"
                fontSize={66}
                fontWeight={800}
                letterSpacing={2}
                fill={GOLD_COLOR}
                className="logo-estd"
                style={{ opacity: 0 }}
              >
                <textPath
                  href="#preloader-estd-arc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  Estd: 2015
                </textPath>
              </text>
            </g>

            <g
              id="preloader-diamond-stars"
              fill={WHITE_COLOR}
              filter="url(#preloader-logo-shadow)"
            >
              {STAR_PATHS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  className="logo-star"
                  style={{ opacity: 0 }}
                />
              ))}
            </g>

            <g
              id="preloader-mountains-and-hiker"
              fill={WHITE_COLOR}
              fillRule="evenodd"
              filter="url(#preloader-logo-shadow)"
            >
              {MOUNTAIN_PATHS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  className="logo-mountain"
                  style={{ opacity: 0 }}
                />
              ))}
            </g>

            <g id="preloader-brand-text" textAnchor="middle">
              <text
                x={627}
                y={894}
                textLength={1100}
                lengthAdjust="spacingAndGlyphs"
                fontFamily="'Montserrat', 'Poppins', 'Futura', 'Arial Black', Helvetica, Arial, sans-serif"
                fontSize={136}
                fontWeight={800}
                letterSpacing={3}
                fill={GOLD_COLOR}
                className="logo-text"
                style={{ opacity: 0 }}
              >
                THREE DIAMOND
              </text>

              <text
                x={634}
                y={1008}
                fontFamily="'Montserrat', 'Poppins', 'Futura', 'Helvetica Neue', Arial, sans-serif"
                fontSize={88}
                fontWeight={600}
                letterSpacing={28}
                fill={WHITE_COLOR}
                filter="url(#preloader-logo-shadow)"
                className="logo-text"
                style={{ opacity: 0 }}
              >
                ADVENTURES
              </text>

              <text
                x={638}
                y={1108}
                fontFamily="'Montserrat', 'Poppins', 'Futura', 'Helvetica Neue', Arial, sans-serif"
                fontSize={76}
                fontWeight={600}
                letterSpacing={24}
                fill={WHITE_COLOR}
                filter="url(#preloader-logo-shadow)"
                className="logo-text"
                style={{ opacity: 0 }}
              >
                PVT LTD
              </text>
            </g>
          </svg>
        </div>

        {/* Progress Counter */}
        <div className="mt-2 flex flex-col items-center justify-center sm:mt-3">
          <div className="font-oswald text-2xl font-light leading-tight tracking-tight text-white tabular-nums sm:text-3xl">
            {progress}%
          </div>
          <p className="mt-1 font-sans text-[10px] font-medium uppercase text-white/70 sm:text-xs">
            PREPARING YOUR JOURNEY
          </p>
        </div>
      </div>
    </div>
  );
}
