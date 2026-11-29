"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// Kept outside the component so the object is never recreated
const options = {
  autoRaf: false, // GSAP drives the animation loop
  lerp: 0.1, // higher = snappier, lower = floatier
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