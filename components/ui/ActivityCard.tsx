
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export interface TrekkingPackage {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  description: string;
  attractions: string[];
  href: string;
}

interface TrekkingPackageCardProps {
  trek: TrekkingPackage;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
  theme?: "default" | "forest";
}

export default function ActivityCard({
  trek,
  theme = "default",
}: TrekkingPackageCardProps) {
  const isForest = theme === "forest";

  return (
    <article
      className={`group/card relative flex h-full flex-col border transition-colors duration-500 motion-reduce:transition-none ${
        isForest
          ? "border-[#A8B99A]/50 bg-[#F7F6EF] hover:border-[#315C45]/60"
          : "border-slate-200/80 bg-white hover:border-slate-300"
      }`}
    >
      <Link
        href={trek.href}
        aria-label={`View ${trek.title}`}
        className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
      />

      {/* Image with title overlay */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
        <Image
          src={trek.image}
          alt={trek.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-1000 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />

        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-linear-to-t ${
            isForest
              ? "from-[#0E2920]/85 via-[#173F32]/25 to-transparent"
              : "from-black/80 via-black/25 to-transparent"
          }`}
        />

        <div className="absolute inset-x-0 bottom-0 p-6">
          <p
            className={`font-sans text-[11px] font-medium uppercase tracking-[0.24em] ${
              isForest ? "text-white/80" : "text-white/80"
            }`}
          >
            {trek.location}
          </p>

          <h3 className="mt-2 line-clamp-2 text-balance font-oswald text-3xl font-medium uppercase leading-tight tracking-wide text-white">
            {trek.title}
          </h3>
        </div>
      </div>

      {/* Description + action */}
      <div className="flex flex-1 flex-col justify-between gap-5 px-6 py-5">
        <p
          className={`text-sm leading-relaxed ${
            isForest ? "text-[#52685A]" : "text-slate-600"
          }`}
        >
          {trek.description}
        </p>

        <div className="relative z-20">
          <Button
            href={`/activities/${trek.id}`}
            variant="primary"
        
            className={`h-11! px-5! font-semibold! ${
              isForest
                ? "border-[#173F32]! bg-[#173F32]! text-[#F7F6EF]! hover:border-[#315C45]! hover:bg-[#315C45]! hover:text-[#173F32]!"
                : ""
            }`}
          >
            Book Your Experience
          </Button>
        </div>
      </div>
    </article>
  );
}
