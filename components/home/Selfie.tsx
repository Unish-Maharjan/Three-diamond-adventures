import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Selfie() {
  return (
    <section
      className="relative h-90 w-full overflow-hidden bg-white sm:h-100 md:h-120 lg:h-200"
    >
      {/* Mountain & Cloud Divider Image focused on the mountain peaks and cloud bed */}
      <div className="relative w-full h-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_84%,transparent_100%)]">
        <Image
          src="/home/selfie.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
      </div>

      {/* Top seamless blend into the section above */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-6 sm:h-14 md:h-28 bg-linear-to-b from-white via-white/70 to-transparent"
      />

      {/* Bottom seamless blend into the section below */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-20 sm:h-32 md:h-44 bg-linear-to-t from-white via-white/50 to-transparent"
      />

      {/* Centered text and button */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
        {/* Soft shade so the white text stays readable over bright clouds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.5)_0%,rgb(0_0_0/0.25)_35%,transparent_70%)]"
        />

        <div className="relative flex max-w-2xl flex-col items-center text-center">
          <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl">
            Your Next Summit Awaits
          </h2>
          <p className="mt-3 max-w-md font-sans text-sm text-white drop-shadow-md sm:text-base md:text-lg">
            Walk above the clouds on a trek planned around you.
          </p>
          <Button
            href="/contact"
            variant="primary"
            size="sm"
            className="mt-6 h-11! px-8!"
          >
            Plan Your Trek
          </Button>
        </div>
      </div>
    </section>
  );
}