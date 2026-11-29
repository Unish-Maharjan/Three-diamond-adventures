"use client";

import { useState } from "react";
import TrekkingPackageCard, {
  type TrekkingPackage,
} from "@/components/trekking/TrekkingPackageCard";
import SectionHeading from "@/components/ui/SectionHeading";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";

const CATEGORIES = [
  "All Activities",
  "Rafting",
  "Bungee Jumping",
  "Paragliding",
  "Jungle Safari",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const ACTIVITY_PACKAGES: TrekkingPackage[] = [
  {
    id: "trishuli-rafting",
    title: "Trishuli White-Water Rafting",
    location: "Trishuli, Nepal",
    category: "Rafting",
    image: "/home/adventure/rafting.jpg",
    elevation: "Grade III+",
    duration: "1 Day",
    attractions: ["River Rapids", "Canyon Views"],
    href: "/trekking/trishuli-rafting",
  },
  {
    id: "bhotekoshi-rafting",
    title: "Bhotekoshi Gorge Rapid Run",
    location: "Sindhupalchok, Nepal",
    category: "Rafting",
    image: "/home/adventure/rafting.jpg",
    elevation: "Grade IV",
    duration: "2 Days",
    attractions: ["Steep Gorges", "Riverside Camp"],
    href: "/trekking/bhotekoshi-rafting",
  },
  {
    id: "kushma-bungee",
    title: "Kushma Cliff Bungee & Swing",
    location: "Parbat, Nepal",
    category: "Bungee Jumping",
    image: "/home/adventure/bungee-jumping.jpg",
    elevation: "228m Drop",
    duration: "1 Day",
    attractions: ["Kali Gandaki Gorge", "Sky Swing"],
    href: "/trekking/kushma-bungee",
  },
  {
    id: "bhotekoshi-bungee",
    title: "Last Resort Gorge Leap",
    location: "Bhotekoshi, Nepal",
    category: "Bungee Jumping",
    image: "/home/adventure/bungee-jumping.jpg",
    elevation: "160m Drop",
    duration: "1 Day",
    attractions: ["Suspension Bridge", "Canyon Swing"],
    href: "/trekking/bhotekoshi-bungee",
  },
  {
    id: "sarangkot-paragliding",
    title: "Sarangkot Tandem Paragliding",
    location: "Pokhara, Nepal",
    category: "Paragliding",
    image: "/home/adventure/para.jpg",
    elevation: "1,600m",
    duration: "45 Mins",
    attractions: ["Phewa Lake", "Annapurna Range"],
    href: "/trekking/sarangkot-paragliding",
  },
  {
    id: "pokhara-thermal-soar",
    title: "Himalayan Ridge Thermal Soar",
    location: "Pokhara, Nepal",
    category: "Paragliding",
    image: "/home/adventure/para.jpg",
    elevation: "2,100m",
    duration: "1.5 Hours",
    attractions: ["Fishtail Views", "Cross-Country"],
    href: "/trekking/pokhara-thermal-soar",
  },
  {
    id: "chitwan-safari",
    title: "Chitwan Wildlife Safari",
    location: "Chitwan, Nepal",
    category: "Jungle Safari",
    image: "/home/adventure/jungle.jpg",
    elevation: "150m",
    duration: "3 Days",
    attractions: ["One-Horned Rhino", "Rapti Canoeing"],
    href: "/trekking/chitwan-safari",
  },
  {
    id: "bardia-wilderness",
    title: "Bardia Tiger Reserve Track",
    location: "Bardia, Nepal",
    category: "Jungle Safari",
    image: "/home/adventure/jungle.jpg",
    elevation: "152m",
    duration: "4 Days",
    attractions: ["Bengal Tiger", "Karnali River"],
    href: "/trekking/bardia-wilderness",
  },
];

export default function Activitygrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All Activities");

  const filteredActivities =
    selectedCategory === "All Activities"
      ? ACTIVITY_PACKAGES
      : ACTIVITY_PACKAGES.filter((item) => item.category === selectedCategory);

  return (
    <section
      aria-label="Explore Adventure Activities"
      className="mx-auto max-w-[1920px] bg-white px-[5%] py-14 sm:py-18 md:py-24"
    >
      <div className="mb-12">
        <SectionHeading title="Explore Our Activities" />
      </div>

      {/* Category Filter Toolbar */}
      <div className="mb-10 bg-white py-1">
        <div
          role="tablist"
          aria-label="Activity categories"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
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

      {/* Activities Grid */}
      <MobileDragCarousel className="md:grid-cols-2 lg:grid-cols-3" gapClassName="gap-7">
        {filteredActivities.map((item) => (
          <TrekkingPackageCard key={item.id} trek={item} />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
