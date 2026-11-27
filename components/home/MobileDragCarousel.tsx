"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

interface MobileDragCarouselProps {
  children: ReactNode;
  className: string;
  gapClassName?: string;
}

export default function MobileDragCarousel({
  children,
  className,
  gapClassName = "gap-6",
}: MobileDragCarouselProps) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; scrollLeft: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActiveIndex = () => {
      const center = track.getBoundingClientRect().left + track.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((child, index) => {
        const rect = child.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < nearestDistance) {
          nearestIndex = index;
          nearestDistance = distance;
        }
      });
      setActiveIndex(nearestIndex);
    };

    track.scrollLeft = 0;
    setActiveIndex(0);
    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    return () => track.removeEventListener("scroll", updateActiveIndex);
  }, [items.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (track && item) {
      const trackRect = track.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const centeredLeft =
        track.scrollLeft +
        itemRect.left -
        trackRect.left -
        (track.clientWidth - item.clientWidth) / 2;
      track.scrollTo({ left: centeredLeft, behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        ref={trackRef}
        className={`-mx-[5.55%] flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[5.55%] pb-2 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:px-0 sm:pb-0 sm:snap-none sm:overflow-visible sm:overscroll-auto ${gapClassName} ${className}`}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          const track = trackRef.current;
          if (track) dragRef.current = { startX: event.clientX, scrollLeft: track.scrollLeft, moved: false };
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          const track = trackRef.current;
          if (!drag || !track) return;
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 4) drag.moved = true;
          if (drag.moved) {
            track.scrollLeft = drag.scrollLeft - delta;
            event.preventDefault();
          }
        }}
        onPointerUp={() => {
          suppressClickRef.current = Boolean(dragRef.current?.moved);
          dragRef.current = null;
        }}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }
        }}
        onPointerLeave={() => {
          dragRef.current = null;
        }}
        style={{ cursor: "grab" }}
      >
        {items.map((item, index) => (
          <div key={index} className="w-full shrink-0 snap-center sm:w-auto sm:shrink sm:snap-start">
            {item}
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-1.5 sm:hidden" aria-label="Carousel pagination">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to item ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => goTo(index)}
            className={`h-1.5 rounded-full transition-all ${
              activeIndex === index ? "w-5 bg-[#013F77]" : "w-1.5 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </>
  );
}
