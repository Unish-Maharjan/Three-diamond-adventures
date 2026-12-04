"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

export default function ActivityGallery({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section aria-labelledby="activity-gallery-heading">
      <h2
        id="activity-gallery-heading"
        className="font-oswald text-3xl font-bold uppercase tracking-tight text-[#173F32] sm:text-4xl"
      >
        Photo Gallery
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`group relative overflow-hidden bg-[#E9EDE3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F32] ${
              index === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                index === 0
                  ? "(min-width: 1024px) 60vw, 92vw"
                  : "(min-width: 1024px) 30vw, 92vw"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D281F]/90 p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center bg-white/10 text-white hover:bg-white/20"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden bg-[#173F32]"
          >
            <Image
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
