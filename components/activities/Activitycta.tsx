import Image from "next/image";
import Button from "@/components/ui/Button";

export default function AcitivityCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="h-[64svh] min-h-96 px-[5%] py-6 sm:h-[74svh]  sm:py-8 lg:h-[80svh]"
    >
      <div className="relative mx-auto h-full max-w-[1920px] overflow-hidden rounded-xl">
        <Image
          src="/images/finalcta.webp"
          alt="Snow-covered Himalayan peaks rising above the clouds"
          fill
          sizes="(min-width: 1920px) 1920px, 90vw"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/35 via-black/15 to-black/30"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-xl flex-col items-center px-5 pt-8 text-center text-white sm:pt-10 lg:pt-12">
          <p className="text-xs font-medium uppercase tracking-wider sm:text-sm">
            Explore with us
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 max-w-lg text-3xl font-semibold uppercase leading-tight tracking-tight drop-shadow-sm sm:text-4xl lg:text-5xl"
          >
            YOUR NEXT ADVENTURE AWAITS.
          </h2>
          <Button
            href="/contact"
            variant="primary"
            className="mt-8 border border-white hover:border-primary bg-[#173f32]!"
          >
            Explore with us
          </Button>
        </div>
      </div>
    </section>
  );
}