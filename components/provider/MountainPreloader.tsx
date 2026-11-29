"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import Button from "@/components/ui/Button";

const STROKE_DRAW_COLOR = "#C6A76B";
const FILL_FINAL_COLOR = "#FFFFFF";

const MOUNTAIN_PATHS = [
  "M2999 2266 c-36 -34 -87 -74 -113 -87 -73 -36 -205 -184 -206 -229 0 -30 -37 -50 -82 -45 -49 6 -65 -5 -133 -90 -22 -28 -46 -57 -55 -66 -8 -9 -32 -35 -53 -58 -39 -43 -50 -48 -70 -31 -54 44 -136 107 -152 117 -11 7 -45 26 -75 44 -30 17 -68 44 -85 59 -56 52 -66 49 -147 -32 -107 -108 -209 -198 -224 -198 -30 0 -88 -44 -161 -121 -43 -46 -95 -100 -115 -121 l-37 -39 -78 6 c-77 7 -80 6 -125 -24 -26 -17 -48 -35 -50 -39 -5 -11 -116 -103 -198 -162 -141 -103 -162 -116 -360 -219 -63 -32 -144 -75 -178 -95 -35 -20 -67 -36 -71 -36 -5 0 -15 -8 -24 -18 -19 -21 -6 -42 26 -42 29 0 198 40 232 55 17 7 41 16 55 20 14 3 33 9 43 12 17 4 16 2 -3 -17 -17 -17 -19 -24 -9 -36 13 -15 89 -17 89 -2 0 4 3 7 8 6 9 -2 31 7 112 46 36 16 67 31 70 32 3 0 22 8 42 17 21 10 44 17 53 17 24 0 17 -19 -10 -26 -14 -3 -25 -10 -25 -14 0 -4 -10 -10 -22 -14 -34 -8 -81 -53 -75 -70 9 -24 62 -24 152 -2 11 3 39 10 62 16 73 18 147 45 276 104 44 20 81 36 83 36 7 0 64 52 98 88 25 27 126 90 126 78 0 -2 -7 -20 -15 -39 -17 -42 -18 -47 -6 -47 5 0 25 31 45 70 l37 69 -39 -13 c-70 -25 -116 -54 -177 -111 -65 -62 -199 -132 -340 -180 -88 -30 -286 -77 -294 -70 -2 3 -2 6 0 8 2 1 20 10 39 21 160 85 311 169 308 171 -2 2 -48 -7 -103 -21 -55 -13 -109 -24 -121 -24 -11 0 -63 -21 -115 -46 -88 -43 -219 -94 -243 -94 -6 0 40 35 102 77 61 42 110 78 108 80 -2 2 -25 -6 -51 -17 -151 -65 -516 -179 -515 -162 1 4 68 41 151 82 311 155 427 228 652 415 131 107 136 110 236 90 l44 -8 126 131 c103 107 137 136 183 156 44 19 87 54 185 149 l128 125 40 -35 c22 -19 81 -59 132 -89 51 -30 95 -59 98 -64 3 -5 33 -30 66 -56 l60 -46 30 28 c17 16 72 78 122 137 l92 109 45 -6 c45 -6 47 -5 133 65 96 78 112 105 23 40 -30 -23 -58 -41 -61 -41 -3 0 20 34 51 75 54 72 114 125 179 158 17 8 57 42 89 75 l59 60 85 -89 c46 -49 114 -111 149 -137 41 -30 88 -78 128 -132 66 -88 135 -162 135 -144 0 6 -11 21 -25 34 -14 13 -23 25 -21 27 6 6 178 -97 249 -149 37 -28 66 -52 65 -54 -6 -5 -112 33 -157 56 -55 27 -63 20 -14 -12 66 -43 101 -58 138 -58 l37 0 -29 -37 c-45 -58 -50 -70 -21 -48 144 111 194 154 263 226 45 46 90 97 102 113 l20 30 89 -90 c49 -49 143 -135 209 -190 66 -56 168 -151 226 -212 59 -62 119 -119 135 -127 22 -11 47 -13 105 -9 42 4 89 4 104 0 14 -4 63 -42 108 -85 154 -146 283 -241 473 -349 97 -55 204 -105 210 -99 8 7 -20 25 -161 102 -77 42 -142 80 -145 85 -3 4 -20 15 -38 24 -19 10 -55 33 -80 53 -26 19 -60 44 -76 56 -17 12 -55 45 -85 73 -31 29 -78 72 -106 98 -77 71 -101 79 -205 71 l-88 -7 -149 149 c-81 81 -193 185 -248 230 -55 45 -138 120 -184 167 -46 47 -87 86 -91 86 -4 0 -29 -26 -55 -57 -66 -78 -148 -159 -215 -212 -49 -39 -55 -42 -58 -24 -4 24 -36 55 -118 110 -62 42 -194 113 -211 113 -5 0 -34 33 -64 73 -31 43 -83 96 -124 127 -38 30 -111 96 -160 147 -50 51 -95 93 -100 93 -6 0 -40 -29 -76 -64z",
  "M3047 2119 c-14 -30 -30 -78 -36 -108 -11 -54 -84 -181 -159 -279 -18 -24 -32 -45 -30 -47 2 -2 53 28 113 66 60 38 111 69 115 69 3 0 27 -18 53 -39 l47 -39 -97 -53 c-54 -28 -132 -70 -173 -92 -103 -54 -134 -79 -182 -145 -56 -77 -179 -195 -274 -264 -76 -54 -220 -138 -238 -138 -4 0 36 48 91 108 144 156 283 326 283 345 0 7 -317 -183 -505 -303 -283 -180 -525 -320 -556 -320 -7 0 -2 8 11 17 131 90 552 447 673 570 l68 70 -55 46 c-30 26 -59 47 -66 47 -6 0 -23 11 -38 26 -71 66 -164 136 -171 128 -4 -5 -16 -46 -26 -91 -18 -81 -18 -81 3 -115 l21 -35 -32 -15 c-56 -27 -96 -67 -103 -103 -5 -29 -17 -41 -78 -79 -85 -53 -256 -146 -256 -140 0 3 9 23 21 46 20 40 89 199 89 206 0 6 -204 -175 -241 -214 -63 -67 -180 -224 -167 -224 51 2 137 34 196 74 74 51 143 73 321 105 62 12 116 23 122 26 40 26 -46 -83 -120 -150 -157 -143 -194 -184 -181 -200 18 -21 25 -20 115 26 44 23 103 53 130 67 28 14 52 29 55 32 3 4 21 15 40 26 19 10 37 21 40 25 3 3 23 16 45 29 22 13 42 26 45 30 3 3 34 23 70 44 36 22 102 63 147 93 46 29 85 53 87 53 2 0 28 16 57 35 30 19 59 35 66 35 7 0 13 4 13 8 0 8 43 32 56 32 7 0 -27 -47 -63 -86 -15 -17 -59 -66 -98 -110 -38 -43 -80 -88 -91 -99 -30 -30 -38 -60 -20 -74 12 -10 25 -7 68 13 98 48 183 102 233 149 17 16 41 36 55 44 14 9 59 54 100 101 102 116 179 192 195 192 8 0 20 6 27 14 8 8 58 36 112 62 53 27 106 53 116 59 11 5 20 13 20 17 0 5 6 8 13 8 14 0 47 35 47 50 0 15 -100 90 -120 90 -11 0 -41 -13 -68 -29 -47 -28 -49 -28 -43 -8 3 12 22 47 42 77 36 54 41 69 74 183 18 64 24 64 70 7 11 -13 30 -34 43 -45 22 -19 45 -62 70 -130 42 -120 108 -272 125 -292 52 -59 136 -99 152 -73 3 5 18 10 33 10 l27 0 -29 -19 c-16 -11 -37 -37 -47 -59 -10 -21 -39 -61 -64 -87 -25 -27 -45 -52 -45 -57 0 -4 -9 -28 -21 -53 -15 -32 -29 -47 -53 -55 -18 -6 -55 -32 -83 -59 -57 -55 -177 -148 -207 -162 -12 -5 -51 -26 -88 -47 -65 -36 -70 -37 -143 -32 -98 7 -617 4 -675 -4 -41 -5 -164 -24 -200 -30 -123 -23 -225 -50 -315 -84 -75 -27 -100 -45 -90 -63 8 -11 115 -11 198 2 29 4 75 10 102 13 28 3 61 7 75 11 52 12 171 18 350 19 226 1 336 -12 376 -45 20 -17 262 -12 325 7 10 3 30 6 45 9 16 2 43 6 59 9 184 32 588 38 790 11 43 -5 129 -18 138 -21 4 -1 14 -2 22 -3 33 -2 11 -17 -60 -40 -86 -28 -125 -60 -101 -81 11 -9 45 -11 123 -6 60 3 119 7 133 10 14 2 52 7 85 11 59 7 254 45 320 64 18 5 36 7 39 4 2 -3 20 0 38 6 135 43 349 47 637 10 42 -5 80 -5 89 0 13 7 13 9 -4 14 -57 18 -233 31 -419 31 l-210 1 -210 -47 c-203 -45 -372 -71 -540 -82 l-80 -6 43 20 c38 17 135 48 242 77 l35 10 -55 12 c-196 44 -321 55 -610 55 -211 -1 -314 -5 -395 -17 -257 -39 -371 -50 -429 -43 -34 5 -54 11 -47 15 17 11 -80 29 -227 43 -151 15 -358 1 -662 -42 -181 -25 -244 -30 -199 -16 8 2 50 16 94 30 104 33 265 71 390 93 81 13 170 17 472 17 352 1 372 0 351 -16 -21 -15 -21 -17 -5 -24 10 -3 133 13 275 37 146 24 287 42 327 42 140 -2 575 -67 760 -115 102 -26 182 -21 370 22 117 27 152 32 215 27 138 -11 339 -52 492 -101 34 -11 46 -11 42 -3 -6 18 -46 33 -164 62 -58 15 -121 31 -140 36 -31 9 -59 14 -108 18 -7 0 -12 7 -11 14 1 6 1 17 0 24 0 7 -82 53 -181 104 -161 81 -282 160 -317 206 -10 12 -9 22 2 44 14 27 14 30 -17 64 -17 20 -48 45 -70 56 -37 19 -38 20 -22 43 13 20 13 28 2 45 -7 12 -16 21 -20 21 -3 0 -20 11 -37 25 -31 26 -32 43 -5 75 13 16 8 66 -7 76 -5 3 -9 19 -9 37 l0 31 28 -31 c15 -17 36 -43 47 -57 11 -14 47 -44 80 -67 67 -47 114 -96 115 -120 0 -21 52 -77 67 -72 6 2 14 -1 18 -6 3 -6 15 -11 25 -11 11 0 40 -25 67 -57 49 -59 203 -213 212 -213 4 0 24 -16 45 -35 45 -39 360 -198 416 -210 8 -2 28 -8 43 -14 29 -11 242 -67 292 -76 17 -3 59 -8 95 -11 101 -10 62 10 -70 35 -132 26 -296 71 -390 108 -105 41 -280 128 -345 171 -78 51 -193 159 -262 244 -54 68 -94 98 -132 98 -23 0 -61 44 -61 71 0 24 -63 87 -125 124 -34 20 -69 56 -110 112 -33 45 -63 82 -66 82 -4 1 -9 -21 -13 -48 -5 -35 -2 -61 10 -90 15 -39 15 -42 -8 -84 l-25 -43 46 -33 c25 -18 52 -36 60 -41 11 -7 10 -13 -8 -35 -11 -15 -21 -30 -21 -34 0 -3 25 -19 56 -35 31 -16 62 -40 71 -52 13 -20 13 -26 -1 -53 l-16 -30 46 -43 c25 -24 71 -60 102 -81 66 -44 346 -187 368 -187 8 0 14 -4 14 -8 0 -8 -151 -32 -198 -32 -32 0 -274 149 -404 247 l-116 90 20 32 c16 25 19 38 12 63 -9 30 -11 28 -64 -84 -45 -95 -60 -117 -80 -121 -14 -3 -34 -13 -45 -21 -19 -15 -17 -15 25 -16 45 0 98 -11 134 -25 16 -7 17 -6 7 13 -18 33 -13 58 15 77 24 16 26 16 40 -2 7 -10 26 -49 40 -86 15 -37 31 -70 36 -73 20 -12 6 -22 -19 -14 -16 6 -81 19 -146 30 -129 22 -387 28 -387 10 0 -5 15 -10 33 -10 85 -1 265 -11 287 -15 14 -3 61 -12 105 -20 44 -8 89 -17 100 -20 11 -3 28 0 38 7 19 15 18 20 -28 132 -8 18 -7 18 21 0 16 -9 34 -23 39 -29 6 -6 33 -25 60 -43 28 -17 55 -35 60 -40 6 -5 15 -11 21 -13 27 -12 114 -65 114 -70 0 -4 -12 -9 -27 -12 -217 -43 -282 -50 -321 -36 -12 5 -33 11 -45 13 -12 3 -89 18 -172 35 -82 16 -222 39 -310 51 -88 11 -192 25 -232 30 -40 5 -78 8 -85 5 -27 -10 -148 -21 -148 -13 0 4 4 8 10 8 14 0 71 41 107 78 19 19 41 32 57 32 43 0 78 43 84 103 3 41 11 58 34 81 26 26 32 28 50 17 11 -7 37 -22 57 -33 20 -11 48 -29 63 -39 14 -11 31 -19 37 -19 6 0 11 -4 11 -10 0 -5 6 -10 14 -10 7 0 20 -7 27 -16 11 -14 11 -18 -2 -28 -27 -21 -82 -97 -75 -104 8 -8 126 111 126 127 0 5 -51 40 -112 77 -62 37 -125 75 -140 85 l-26 19 -46 -47 c-41 -42 -46 -52 -46 -93 0 -50 -21 -80 -55 -80 -21 0 -85 -38 -85 -51 0 -20 -84 -62 -211 -105 -144 -48 -289 -88 -296 -81 -2 3 36 26 84 52 140 76 220 131 298 205 41 39 81 70 89 70 27 0 75 51 86 91 7 23 33 64 65 100 30 33 60 76 67 95 11 30 17 35 66 45 53 11 90 9 124 -5 11 -5 17 -2 20 11 4 18 -122 194 -144 202 -7 2 -8 -10 -4 -35 l7 -39 -32 40 c-18 22 -75 83 -126 135 l-93 95 36 -90 c20 -49 41 -102 47 -117 12 -30 27 -37 27 -13 0 8 3 15 6 15 4 0 40 -31 80 -70 41 -38 79 -70 84 -70 6 0 10 -4 10 -9 0 -5 -22 -3 -48 4 -41 10 -53 10 -76 -2 -36 -19 -73 -5 -119 46 -33 37 -57 89 -132 285 -28 73 -50 112 -84 150 -25 28 -60 69 -78 91 l-32 39 -24 -55z m418 -356 c13 -16 25 -31 25 -35 0 -13 -38 5 -44 20 -3 10 -9 23 -12 30 -10 21 6 13 31 -15z m-1471 -57 c23 -18 59 -50 81 -69 22 -20 45 -37 52 -37 17 0 73 -50 73 -65 0 -11 -73 -86 -195 -200 -46 -43 -202 -175 -208 -175 -3 0 1 14 10 31 24 48 2 59 -87 44 -25 -4 -54 -8 -65 -10 -11 -2 -41 -8 -68 -13 -56 -11 -69 -2 -24 18 18 7 50 25 72 40 22 15 45 29 50 31 6 2 34 20 63 38 44 29 54 41 63 78 10 37 19 47 63 72 47 27 88 71 67 71 -29 0 -36 113 -10 162 13 24 15 23 63 -16z m1673 -109 c29 -39 32 -47 16 -46 -23 1 -87 74 -78 89 11 17 24 8 62 -43z m-2198 -289 c-30 -59 -40 -99 -29 -113 7 -8 1 -16 -18 -26 -38 -19 -136 -81 -142 -89 -3 -4 -20 -10 -38 -13 l-33 -7 22 33 c13 17 26 34 29 37 3 3 17 21 32 40 53 71 168 180 189 180 5 0 0 -19 -12 -42z m2706 -142 c18 -13 18 -14 -2 -20 -12 -4 -27 -22 -35 -40 -10 -26 -17 -32 -32 -27 -17 7 -17 8 -2 23 9 9 16 22 16 28 0 16 19 50 28 50 5 0 17 -6 27 -14z",
  "M2710 1765 c-22 -27 -111 -98 -116 -93 -2 3 3 22 11 43 22 50 11 57 -13 8 -11 -21 -41 -66 -66 -100 -25 -35 -43 -63 -40 -63 27 0 255 202 242 215 -3 3 -11 -2 -18 -10z",
  "M3985 1594 c-54 -66 -107 -174 -94 -191 9 -9 20 7 50 68 21 44 51 100 65 125 14 24 24 44 21 44 -2 0 -22 -21 -42 -46z",
  "M1668 1480 c-20 -33 -34 -60 -30 -60 4 0 24 27 45 60 20 33 34 60 30 60 -5 0 -25 -27 -45 -60z",
  "M3683 1438 c-18 -6 -33 -16 -33 -23 0 -25 61 -95 106 -121 43 -25 144 -64 166 -64 13 0 -181 215 -196 217 -6 0 -26 -4 -43 -9z m51 -30 c58 -61 98 -109 93 -114 -7 -8 -73 31 -109 64 -36 33 -36 52 0 61 2 1 9 -5 16 -11z",
  "M1181 1250 c-21 -5 -205 -180 -197 -188 8 -8 160 95 213 144 60 55 58 62 -16 44z",
  "M5011 1106 l105 -103 82 -6 82 -5 -42 30 c-24 17 -77 61 -118 98 -93 82 -107 90 -167 90 l-48 0 106 -104z m71 11 c76 -66 91 -87 61 -87 -10 0 -52 34 -93 75 -93 93 -71 102 32 12z",
];

export default function MountainPreloader() {
  const [progress, setProgress] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const [visible, setVisible] = useState(true);

  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);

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

    if (typeof document !== "undefined") {
      document.documentElement.dataset.ready = "true";
    }
    window.dispatchEvent(new Event("app:ready"));

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setVisible(false);
      },
    });

    if (contentRef.current) {
      tl.to(contentRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.4,
        ease: "power2.in",
      });
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.75,
          ease: "power2.inOut",
        },
        "-=0.15",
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

    const paths = pathRefs.current.filter(
      (el): el is SVGPathElement => el !== null,
    );
    if (paths.length > 0) {
      gsap.to(paths, {
        fill: FILL_FINAL_COLOR,
        fillOpacity: 1,
        stroke: FILL_FINAL_COLOR,
        duration: 0.45,
        ease: "power2.out",
      });
    }

    gsap.to(counterRef.current, {
      value: 100,
      duration: 0.35,
      ease: "power1.out",
      onUpdate: () => {
        setProgress(Math.round(counterRef.current.value));
      },
      onComplete: () => {
        setProgress(100);
        setTimeout(() => {
          if (!exitingRef.current) {
            setReadyToEnter(true);
          }
        }, 300);
      },
    });
  }, []);

  useEffect(() => {
    if (!readyToEnter || !actionRef.current) return;

    gsap.fromTo(
      actionRef.current,
      { opacity: 0, y: 6, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" },
    );

    const autoEnterTimer = setTimeout(() => {
      if (!exitingRef.current) {
        handleEnter();
      }
    }, 25000);

    return () => clearTimeout(autoEnterTimer);
  }, [readyToEnter, handleEnter]);

  useEffect(() => {
    let cancelled = false;

    const markReady = () => {
      if (cancelled || assetsReadyRef.current) return;
      assetsReadyRef.current = true;
      tryFinalize();
    };

    const checkReady = () => {
      if (document.readyState === "complete") {
        markReady();
      }
    };

    if (document.readyState === "complete") {
      markReady();
    } else {
      window.addEventListener("load", markReady, { once: true });
    }

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(checkReady).catch(() => {});
    }

    const fallbackTimer = setTimeout(markReady, 6000);

    return () => {
      cancelled = true;
      window.removeEventListener("load", markReady);
      clearTimeout(fallbackTimer);
    };
  }, [tryFinalize]);

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const paths = pathRefs.current.filter(
        (el): el is SVGPathElement => el !== null,
      );

      if (reducedMotion) {
        if (paths.length > 0) {
          gsap.set(paths, {
            strokeDashoffset: 0,
            fill: FILL_FINAL_COLOR,
            fillOpacity: 1,
            stroke: FILL_FINAL_COLOR,
            opacity: 1,
          });
        }
        timelineDoneRef.current = true;
        assetsReadyRef.current = true;
        finalizedRef.current = true;
        setProgress(100);
        setReadyToEnter(true);
        return;
      }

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

      if (paths.length > 0) {
        tl.to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 2.6,
            ease: "power2.inOut",
          },
          0,
        ).to(
          paths,
          {
            fill: FILL_FINAL_COLOR,
            fillOpacity: 1,
            stroke: FILL_FINAL_COLOR,
            duration: 0.55,
            ease: "power2.out",
          },
          2.15,
        );
      }
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [visible, tryFinalize]);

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
      <div className="my-auto flex w-full max-w-[1400px] flex-col items-center justify-center">
        {/* Mountain Panorama SVG from public/logo/preloader.svg */}
        <div className="relative flex w-[120vw] shrink-0 justify-center sm:w-[96vw] sm:max-w-[1500px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="10 58 584 190"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Three Diamond Adventures Himalayan Mountain Panorama"
            className="pointer-events-none block h-auto max-h-[58vh] w-full"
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

        {/* Brand Lockup, Progress Counter & Enter CTA */}
        <div
          ref={contentRef}
          className="mt-3 flex w-full shrink-0 flex-col items-center justify-center px-4 text-center sm:mt-4"
        >
          <div className="relative flex h-12 w-auto items-center justify-center sm:h-14 md:h-16">
            <Image
              src="/logo/logo-3.png"
              alt="Three Diamond Adventures"
              width={240}
              height={96}
              priority
              className="h-full w-auto max-w-[155px] object-contain sm:max-w-[180px] md:max-w-[205px]"
            />
          </div>

          <div className="relative mt-2.5 flex h-14 w-full max-w-4xl items-center justify-center sm:mt-3 sm:h-16">
            <div
              className={`flex flex-col items-center justify-center transition-opacity duration-300 ${
                readyToEnter
                  ? "pointer-events-none opacity-0"
                  : "opacity-100"
              }`}
            >
              <div className="font-oswald text-2xl font-light leading-tight tracking-tight text-white tabular-nums sm:text-3xl">
                {progress}%
              </div>
              <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-white/70 sm:text-xs">
                PREPARING YOUR JOURNEY
              </p>
            </div>

            {readyToEnter && (
              <div
                ref={actionRef}
                className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center whitespace-nowrap"
              >
                <Button
                  href="/"
                  variant="primary-inverse"
                  size="sm"
                  onClick={handleEnter}
                  className="h-12 w-40  border-2 border-primary hover:border hover:border-white 
                  text-[16px]!"
                >
                  Enter Journey
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
