import Image from "next/image";
import PermitNotesAndSources from "./PermitNotesAndSources";
import PermitTables from "./PermitTables";

export default function PermitsAndFeesPage() {
  return (
    <div className="w-full bg-white">
      {/* Top Hero Banner */}
      <section className="relative flex min-h-[340px] items-end overflow-hidden bg-primary pt-28 pb-12 text-white sm:min-h-[380px] sm:pb-14">
        <Image
          src="/about/about.webp"
          alt="Himalayan mountain trails in Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/55 via-black/45 to-black/75"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-oswald text-4xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Trekking Permits &amp; Conservation Fees
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <PermitTables />
        <PermitNotesAndSources />
      </div>
    </div>
  );
}
