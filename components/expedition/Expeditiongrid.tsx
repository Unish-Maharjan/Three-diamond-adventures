"use client";

import { useEffect, useState } from "react";
import TrekkingPackageCard, {
  type TrekkingPackage,
} from "@/components/trekking/TrekkingPackageCard";
import SectionHeading from "@/components/ui/SectionHeading";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const CATEGORIES = [
  "All Expeditions",
  "8000m Expeditions",
  "7000m Alpine Peaks",
  "6000m Peak Climbing",
  "Fast-Track Ascents",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const getCategoryId = (category: CategoryFilter) =>
  category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const EXPEDITION_PACKAGES: TrekkingPackage[] = [
  {
    id: "everest-south-col",
    title: "Mt. Everest South Col",
    location: "Khumbu, Nepal",
    category: "8000m Expeditions",
    image: "/home/product/product-2.webp",
    elevation: "8,848.86m",
    duration: "60 Days",
    attractions: ["Khumbu Icefall", "Hillary Step"],
    href: "/trekking/everest-south-col",
  },
  {
    id: "manaslu-summit",
    title: "Manaslu Autumn Summit",
    location: "Gorkha, Nepal",
    category: "8000m Expeditions",
    image: "/about/ourstory/story-1.webp",
    elevation: "8,163m",
    duration: "38 Days",
    attractions: ["Larkya La", "North Face"],
    href: "/trekking/manaslu-summit",
  },
  {
    id: "kanchenjunga-climb",
    title: "Kanchenjunga Ascent",
    location: "Taplejung, Nepal",
    category: "8000m Expeditions",
    image: "/about/ourstory/story-3.webp",
    elevation: "8,586m",
    duration: "52 Days",
    attractions: ["Yalung Glacier", "Base Camp"],
    href: "/trekking/kanchenjunga-climb",
  },
  {
    id: "ama-dablam-ridge",
    title: "Ama Dablam Ridge Climb",
    location: "Khumbu, Nepal",
    category: "7000m Alpine Peaks",
    image: "/home/product/product-3.webp",
    elevation: "6,812m",
    duration: "28 Days",
    attractions: ["Yellow Tower", "Mushroom Ridge"],
    href: "/trekking/ama-dablam-ridge",
  },
  {
    id: "himlung-himal",
    title: "Himlung Himal Expedition",
    location: "Nar Phu, Nepal",
    category: "7000m Alpine Peaks",
    image: "/about/ourstory/story-2.webp",
    elevation: "7,126m",
    duration: "30 Days",
    attractions: ["Phu Village", "High Camp"],
    href: "/trekking/himlung-himal",
  },
  {
    id: "island-peak-climb",
    title: "Island Peak (Imja Tse)",
    location: "Khumbu, Nepal",
    category: "6000m Peak Climbing",
    image: "/home/product/product-4.webp",
    elevation: "6,189m",
    duration: "18 Days",
    attractions: ["Chukung Valley", "Headwall"],
    href: "/trekking/island-peak-climb",
  },
  {
    id: "mera-peak-climb",
    title: "Mera Peak High-Camp",
    location: "Hinku Valley, Nepal",
    category: "6000m Peak Climbing",
    image: "/home/product/product-1.webp",
    elevation: "6,476m",
    duration: "18 Days",
    attractions: ["Zatrwa La", "5x 8000m View"],
    href: "/trekking/mera-peak-climb",
  },
  {
    id: "fast-track-everest",
    title: "Fast-Track Everest",
    location: "Khumbu, Nepal",
    category: "Fast-Track Ascents",
    image: "/about/about.webp",
    elevation: "8,848.86m",
    duration: "30 Days",
    attractions: ["Pre-Acclimatized", "Heli Support"],
    href: "/trekking/fast-track-everest",
  },
];

export default function Expeditiongrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All Expeditions");

  useEffect(() => {
    const syncCategoryFromHash = () => {
      const category = CATEGORIES.find(
        (item) => getCategoryId(item) === window.location.hash.slice(1),
      );

      if (category) setSelectedCategory(category);
    };

    syncCategoryFromHash();
    window.addEventListener("hashchange", syncCategoryFromHash);
    return () => window.removeEventListener("hashchange", syncCategoryFromHash);
  }, []);

  const filteredExpeditions =
    selectedCategory === "All Expeditions"
      ? EXPEDITION_PACKAGES
      : EXPEDITION_PACKAGES.filter(
          (item) => item.category === selectedCategory,
        );

  return (
    <section
      aria-label="Explore High-Altitude Expeditions"
      className="mx-auto max-w-[1920px] bg-white px-[5%] py-14 sm:py-18 md:py-24"
    >
      <div className="mb-12">
        <SectionHeading title="Explore Our Expeditions" />
      </div>

      {/* Category Filter Toolbar */}
      <div className="mb-10 bg-white py-1">
        <div
          role="tablist"
          aria-label="Expedition categories"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                id={getCategoryId(category)}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-none px-4 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B] sm:text-[13px] ${
                  isActive
                    ? "bg-primary text-white"
                    : "border border-slate-200/80 bg-white text-slate-700 hover:border-slate-400/80 hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expeditions Grid */}
      <MobileDragCarousel className="md:grid-cols-2 lg:grid-cols-3" gapClassName="gap-7">
        {filteredExpeditions.map((trek) => (
          <TrekkingPackageCard key={trek.id} trek={trek} />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
