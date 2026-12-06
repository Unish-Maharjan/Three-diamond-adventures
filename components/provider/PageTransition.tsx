"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReducedMotion) return;

      const overlay = overlayRef.current;
      const logo = logoRef.current;
      if (!overlay || !logo) return;

      e.preventDefault();
      if (isTransitioning.current) return;
      isTransitioning.current = true;

      const targetPath = `${url.pathname}${url.search}${url.hash}`;
      overlay.style.backgroundColor = url.pathname.startsWith("/activities")
        ? "#173F32"
        : "";

      gsap.killTweensOf([overlay, logo]);
      const tl = gsap.timeline({
        onComplete: () => {
          router.push(targetPath);
        },
      });

      tl.set(overlay, {
        yPercent: 100,
        autoAlpha: 1,
        pointerEvents: "auto",
      })
        .set(logo, { scale: 0.88, opacity: 0 })
        .to(overlay, {
          yPercent: 0,
          duration: 0.38,
          ease: "power3.inOut",
        })
        .to(
          logo,
          {
            scale: 1,
            opacity: 1,
            duration: 0.25,
            ease: "power2.out",
          },
          "-=0.15",
        );
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (!overlay || !logo) return;

    if (!isTransitioning.current) {
      return;
    }

    gsap.killTweensOf([overlay, logo]);
    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning.current = false;
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
      },
    });

    tl.to(logo, {
      scale: 0.94,
      opacity: 0,
      duration: 0.2,
      delay: 0.12,
      ease: "power2.in",
    }).to(overlay, {
      yPercent: -100,
      duration: 0.45,
      ease: "power3.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-primary opacity-0"
    >
      <div ref={logoRef} className="relative h-28 w-28 sm:h-36 sm:w-36">
        <Image
          src="/logo/logo-3.png"
          alt="Three Diamond Adventures"
          fill
          priority
          sizes="144px"
          className="object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
        />
      </div>
    </div>
  );
}
