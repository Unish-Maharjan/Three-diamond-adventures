import Image from "next/image";
import TrustCounter from "./TrustCounter";

export default function CompanyInformation() {
  return (
    <section
      aria-label="About the Company and Key Achievements"
      className="w-full bg-white pt-14 pb-16 sm:pt-24 sm:pb-28 md:pt-28 md:pb-32 px-[5%]"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Company Logo */}
        <div className="mb-8 sm:mb-10 md:mb-12 flex items-center justify-center">
          <Image
            src="/logo/logo-2.png"
            alt="Three Diamond Adventures Logo"
            width={120}
            height={120}
            priority
            className="h-24 sm:h-28 md:h-35 w-auto object-contain"
          />
        </div>

        {/* Editorial Statement */}
        <p className="font-serif text-slate-700 text-base sm:text-lg md:text-xl lg:text-[21px] leading-relaxed sm:leading-[1.9] md:leading-[2] font-normal tracking-normal">
          Founded on the extraordinary vision, achievements and unparalleled
          mountaineering expertise of the late Nimsdai Purja MBE, alongside
          fellow record-breaking mountaineers Mingma David Sherpa and TJ Gurung,
          Elite Exped continues to carry forward a legacy of pushing boundaries
          and redefining what is possible. Driven by the same pioneering spirit,
          we empower people to discover their true potential through
          extraordinary adventures, taking them above and beyond on some of the
          world&apos;s most breathtaking high-altitude expeditions.
        </p>
        </div>
      {/* Trust Counter Section */}
      <div className="max-w-5xl mx-auto mt-10 sm:mt-15 md:mt-14 pt-10 sm:pt-10">
        <TrustCounter />
      </div>
    </section>
  );
}
