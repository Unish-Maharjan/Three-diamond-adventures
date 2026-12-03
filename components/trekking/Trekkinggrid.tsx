"use client";

import { useState } from "react";
import { LayoutGrid, Scale, X } from "lucide-react";
import Button from "@/components/ui/Button";
import TrekkingPackageCard, {
  type TrekkingPackage,
} from "@/components/trekking/TrekkingPackageCard";
import SectionHeading from "../ui/SectionHeading";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const DIFFICULTIES = [
  "All Treks",
  "Beginner",
  "Intermediate",
  "Expert",
] as const;

type DifficultyFilter = (typeof DIFFICULTIES)[number];

const TREKKING_PACKAGES: TrekkingPackage[] = [
  {
    id: "rolwaling-valley",
    title: "Rolwaling Valley Trek",
    location: "Himalayas, Nepal",
    category: "Hidden Gems",
    difficulty: "Expert",
    image: "/about/ourstory/story-3.webp",
    elevation: "5,100m",
    duration: "12 Days",
    attractions: ["Tsho Rolpa Lake", "Yalung Ri"],
    href: "/trekking/rolwaling-valley",
  },
  {
    id: "lumba-sumba",
    title: "Lumba Sumba Trek",
    location: "Himalayas, Nepal",
    category: "Hidden Gems",
    difficulty: "Expert",
    image: "/about/ourstory/story-1.webp",
    elevation: "5,100m",
    duration: "12 Days",
    attractions: ["The Lumba Sumba Pass"],
    href: "/trekking/lumba-sumba",
  },
  {
    id: "dhaulagiri-circuit",
    title: "Dhaulagiri Circuit Trek",
    location: "Himalayas, Nepal",
    category: "Himalayan Icons",
    difficulty: "Expert",
    image: "/home/product/product-2.webp",
    elevation: "5,416m",
    duration: "16 Days",
    attractions: ["French Pass", "Dhaulagiri Icefall"],
    href: "/trekking/dhaulagiri-circuit",
  },
  {
    id: "everest-base-camp",
    title: "Everest Base Camp Trek",
    location: "Khumbu, Nepal",
    category: "Himalayan Icons",
    difficulty: "Intermediate",
    image: "/home/product/product-4.webp",
    elevation: "5,364m",
    duration: "14 Days",
    attractions: ["Kala Patthar", "Namche Bazaar"],
    href: "/trekking/everest-base-camp",
  },
  {
    id: "manaslu-tsum-valley",
    title: "Manaslu & Tsum Valley",
    location: "Gorkha, Nepal",
    category: "Sacred & Cultural",
    difficulty: "Expert",
    image: "/about/ourstory/story-2.webp",
    elevation: "5,106m",
    duration: "15 Days",
    attractions: ["Larkya La Pass", "Mu Gompa"],
    href: "/trekking/manaslu-tsum-valley",
  },
  {
    id: "annapurna-sanctuary",
    title: "Annapurna Sanctuary",
    location: "Annapurna, Nepal",
    category: "Luxury & Premium",
    difficulty: "Beginner",
    image: "/home/product/product-1.webp",
    elevation: "4,130m",
    duration: "10 Days",
    attractions: ["Machapuchare Base", "Jhinu Hot Springs"],
    href: "/trekking/annapurna-sanctuary",
  },
  {
    id: "mardi-himal-ridge",
    title: "Mardi Himal Ridge Trek",
    location: "Annapurna, Nepal",
    category: "Scenic Escapes",
    difficulty: "Beginner",
    image: "/home/countries/nepal.webp",
    elevation: "4,500m",
    duration: "6 Days",
    attractions: ["High Camp Ridge", "Fishtail Panorama"],
    href: "/trekking/mardi-himal-ridge",
  },
  {
    id: "ama-dablam-base",
    title: "Ama Dablam Ridge Trek",
    location: "Khumbu, Nepal",
    category: "Luxury & Premium",
    difficulty: "Intermediate",
    image: "/home/product/product-3.webp",
    elevation: "4,600m",
    duration: "9 Days",
    attractions: ["Pangboche Monastery", "Ama Dablam Base"],
    href: "/trekking/ama-dablam-base",
  },
  {
    id: "upper-mustang",
    title: "Upper Mustang Heritage",
    location: "Mustang, Nepal",
    category: "Sacred & Cultural",
    difficulty: "Beginner",
    image: "/about/about.webp",
    elevation: "3,840m",
    duration: "12 Days",
    attractions: ["Lo Manthang", "Sky Caves"],
    href: "/trekking/upper-mustang",
  },
];

export default function Trekkinggrid() {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<DifficultyFilter>("All Treks");
  const [viewMode, setViewMode] = useState<"list" | "compare">("list");
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  const filteredTreks =
    selectedDifficulty === "All Treks"
      ? TREKKING_PACKAGES
      : TREKKING_PACKAGES.filter((trek) => trek.difficulty === selectedDifficulty);

  const comparedTreks = TREKKING_PACKAGES.filter((trek) =>
    comparedIds.includes(trek.id),
  );

  const toggleCompare = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <section
      id="explore-treks"
      aria-label="Explore Trekking Packages"
      className="scroll-mt-20 mx-auto max-w-[1920px] bg-white px-[5%] py-14 sm:py-18 md:py-24"
    >
      <SectionHeading title="Explore Trekking Packages" />

      {/* Filter & View Mode Toolbar */}
      <div className="mb-8 flex flex-col gap-4 -2xl sm:mb-10 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Filter treks by difficulty"
          className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
        >
          {DIFFICULTIES.map((difficulty) => {
            const active = selectedDifficulty === difficulty;
            return (
              <button
                key={difficulty}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`shrink-0 -full px-4 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {difficulty}
              </button>
            );
          })}
        </div>
      </div>

      {/* List Grid vs Side-by-Side Comparison */}
      {viewMode === "list" ? (
        <MobileDragCarousel className="sm:grid-cols-2 lg:grid-cols-3">
          {filteredTreks.map((trek) => (
            <TrekkingPackageCard
              key={trek.id}
              trek={trek}
              isCompared={comparedIds.includes(trek.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </MobileDragCarousel>
      ) : comparedTreks.length === 0 ? (
        <div className="-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center">
          <p className="font-oswald text-2xl font-bold uppercase text-primary">
            No Treks Selected to Compare
          </p>
          <p className="mt-2 font-sans text-sm text-slate-600">
            Select up to 3 treks using the &ldquo;+ Compare&rdquo; button on any
            card to compare elevations, durations, and highlights side by side.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setViewMode("list")}
            >
              Browse Treks
            </Button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto -2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="p-5 font-oswald text-sm font-bold uppercase tracking-wider text-slate-500">
                  Details
                </th>
                {comparedTreks.map((trek) => (
                  <th key={trek.id} className="p-5 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-oswald text-xl font-bold uppercase text-primary">
                        {trek.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCompare(trek.id)}
                        aria-label={`Remove ${trek.title} from comparison`}
                        className="-full p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-700">
              <tr>
                <td className="p-5 font-semibold text-slate-500">Category</td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5">
                    {trek.category}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-slate-500">Location</td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5">
                    {trek.location}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-slate-500">
                  Max Elevation
                </td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5 font-semibold text-primary">
                    {trek.elevation}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-slate-500">Duration</td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5">
                    {trek.duration}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-slate-500">
                  Major Attractions
                </td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {trek.attractions.map((item) => (
                        <span
                          key={item}
                          className="-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-slate-500">Itinerary</td>
                {comparedTreks.map((trek) => (
                  <td key={trek.id} className="p-5">
                    <Button
                      href={trek.href}
                      variant="primary"
                      size="sm"
                    >
                      View Itinerary
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
