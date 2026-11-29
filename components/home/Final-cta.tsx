import Image from "next/image";
import Button from "@/components/ui/Button";

export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="h-[64svh] min-h-[420px] bg-white px-4 py-6 sm:h-[74svh] sm:px-6 sm:py-8 lg:h-[80svh]"
    >
      <div className="relative mx-auto h-full max-w-[1600px] overflow-hidden rounded-xl bg-[#168ec5]">
        <Image
          src="/home/cta/final.jpeg"
          alt="Snow-covered Himalayan peaks rising above the clouds"
          fill
          sizes="(min-width: 1600px) 1600px, calc(100vw - 32px)"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#07528a]/15 via-transparent to-[#082e50]/10"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-xl flex-col items-center px-5 pt-8 text-center text-white sm:pt-10 lg:pt-[4%]">
          <p className="text-xs font-medium uppercase tracking-[0.08em] sm:text-sm">
            Explore with us
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 max-w-[25ch] text-3xl font-semibold uppercase leading-[1.16] tracking-[-0.025em] drop-shadow-sm sm:text-4xl lg:text-[clamp(2.25rem,3vw,3.25rem)]"
          >
            THE MOUNTAINS ARE CALLING.
          </h2>
        <Button href="/trekking" variant="primary" className="mt-8 border-2 border-white hover:border-2 hover:border-primary">Explore with us</Button>
        </div>
      </div>
    </section>
  );
}
