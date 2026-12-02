import Image, { StaticImageData } from "next/image";

interface ImageDividerProps {
  src?: string | StaticImageData;
  alt?: string;
  className?: string;
  objectPosition?: string;
}

export default function ImageDivider({
  src = "/home/page-divider.webp",
  alt = "Atmospheric alpine mountain landscape above sea of clouds",
  className = "",
  objectPosition = "object-[center_60%]",
}: ImageDividerProps = {}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-[280px] sm:h-[320px] md:h-[420px] lg:h-[500px] overflow-hidden bg-white select-none pointer-events-none ${className}`}
    >
      {/* Mountain & Cloud Divider Image focused on the mountain peaks and cloud bed */}
      <div className="relative w-full h-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${objectPosition}`}
        />
      </div>

      {/* Top seamless blend into the section above */}
      <div className="absolute top-0 inset-x-0 h-16 sm:h-24 md:h-32 bg-gradient-to-b from-white via-white/40 to-transparent" />

      {/* Bottom seamless blend into the section below */}
      <div className="absolute bottom-0 inset-x-0 h-20 sm:h-32 md:h-44 bg-gradient-to-t from-white via-white/50 to-transparent" />
    </div>
  );
}
