"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);


const options = {
  autoRaf: false, // GSAP drives the animation loop
  lerp: 0.06, // higher = snappier, lower = floatier & smoother
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.2,
  anchors: true,
  stopInertiaOnNavigate: true,
};

function ScrollTriggerSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    // Stops jumps when the mobile address bar shows or hides
    ScrollTrigger.config({ ignoreMobileResize: true });

    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);

    // Third argument: update scroll BEFORE other animations in each frame
    gsap.ticker.add(update, false, true);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33); // GSAP default
    };
  }, []);

  return (
    <ReactLenis ref={lenisRef} root options={options}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
