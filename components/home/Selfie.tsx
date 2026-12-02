import Image from "next/image";

// Eased fade: white -> soft sky blue -> clear (no hard edge, no grey band)
const stops = `
  rgb(255 255 255 / 1) 0%,
  rgb(242 246 252 / 0.97) 10%,
  rgb(228 238 248 / 0.9) 20%,
  rgb(214 230 244 / 0.78) 30%,
  rgb(201 221 241 / 0.65) 40%,
  rgb(188 212 238 / 0.5) 50%,
  rgb(174 204 234 / 0.35) 60%,
  rgb(160 196 230 / 0.22) 70%,
  rgb(147 187 227 / 0.1) 80%,
  rgb(134 178 224 / 0.03) 90%,
  rgb(120 170 220 / 0) 100%
`;

export default function Selfie() {
  return (
    <section className="relative h-90 w-full overflow-hidden bg-white sm:h-100 md:h-120 lg:h-200">
      <Image
        src="/home/selfie.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_2%]"
      />

      {/* Top blend: change h-2/5 to make it longer or shorter */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2/5"
        style={{ background: `linear-gradient(to bottom, ${stops})` }}
      />

      {/* Bottom blend */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: `linear-gradient(to top, ${stops})` }}
      />

      {/* Centered text */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
        {/* Soft shade so the white text stays readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.4)_0%,rgb(0_0_0/0.35)_25%,transparent_70%)]"
        />

        <div className="relative flex max-w-2xl flex-col items-center text-center">
          <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-white drop-shadow-md sm:text-2xl md:text-7xl">
            Your Next Summit Awaits 
          </h2>
      
        </div>
      </div>
    </section>
  );
}