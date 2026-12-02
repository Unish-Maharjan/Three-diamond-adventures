
"use client";

import { useState } from "react";
import ActivityCard, {
  type TrekkingPackage,
} from "../ui/ActivityCard";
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
    location: "Trishuli River, Nepal",
    category: "Rafting",
    image: "/home/adventure/rafting.webp",
    description:
      "Navigate exciting white-water rapids through scenic river gorges, surrounded by the beautiful landscapes of central Nepal.",
    attractions: ["White-Water Rapids", "Scenic River Gorge"],
    href: "/trekking/trishuli-rafting",
  },
  {
    id: "kushma-bungee",
    title: "Kushma Bungee Jumping",
    location: "Kushma, Parbat, Nepal",
    category: "Bungee Jumping",
    image: "/home/adventure/bungee-jumping.webp",
    description:
      "Experience a spectacular bungee adventure above the Kali Gandaki Gorge, surrounded by dramatic cliffs and breathtaking scenery.",
    attractions: ["Kali Gandaki Gorge", "Suspension Bridge"],
    href: "/trekking/kushma-bungee",
  },
  {
    id: "chitwan-safari",
    title: "Chitwan Wildlife Safari",
    location: "Chitwan National Park, Nepal",
    category: "Jungle Safari",
    image: "/home/adventure/jungle.webp",
    description:
      "Explore lush forests and open grasslands while discovering the remarkable wildlife and natural beauty of Chitwan National Park.",
    attractions: ["One-Horned Rhinoceros", "Rapti River Canoeing"],
    href: "/trekking/chitwan-safari",
  },
  {
    id: "sarangkot-paragliding",
    title: "Sarangkot Tandem Paragliding",
    location: "Sarangkot, Pokhara, Nepal",
    category: "Paragliding",
    image: "/home/adventure/para.jpg",
    description:
      "Soar above Pokhara Valley and enjoy sweeping views of Phewa Lake, green hills and the magnificent Annapurna mountain range.",
    attractions: ["Phewa Lake Views", "Annapurna Mountain Range"],
    href: "/trekking/sarangkot-paragliding",
  },
  {
    id: "bhotekoshi-rafting",
    title: "Bhote Koshi River Rafting",
    location: "Sindhupalchok, Nepal",
    category: "Rafting",
    image: "/home/adventure/rafting.webp",
    description:
      "Discover the rugged beauty of the Bhote Koshi as the river winds through steep mountain gorges and scenic landscapes.",
    attractions: ["Mountain River Gorges", "Riverside Camping"],
    href: "/trekking/bhotekoshi-rafting",
  },
  {
    id: "bardia-wilderness",
    title: "Bardia Wildlife Safari",
    location: "Bardia National Park, Nepal",
    category: "Jungle Safari",
    image: "/home/adventure/jungle.webp",
    description:
      "Discover the wilderness of Bardia through its rich forests, river landscapes and diverse wildlife habitats.",
    attractions: ["Bengal Tiger Habitat", "Karnali River"],
    href: "/trekking/bardia-wilderness",
  },
  {
    id: "bhotekoshi-bungee",
    title: "Bhote Koshi Bungee Jumping",
    location: "The Last Resort, Sindhupalchok, Nepal",
    category: "Bungee Jumping",
    image: "/home/adventure/bungee-jumping.webp",
    description:
      "Take in the dramatic landscapes of the Bhote Koshi Valley with an unforgettable gorge-side bungee experience.",
    attractions: ["Bhote Koshi Gorge", "Suspension Bridge"],
    href: "/trekking/bhotekoshi-bungee",
  },
  {
    id: "pokhara-thermal-soar",
    title: "Pokhara Paragliding Experience",
    location: "Pokhara, Nepal",
    category: "Paragliding",
    image: "/home/adventure/para.jpg",
    description:
      "Take in panoramic Himalayan views while gliding above Pokhara's beautiful valley, surrounded by mountain peaks and green hills.",
    attractions: ["Machhapuchhre Views", "Pokhara Valley"],
    href: "/trekking/pokhara-thermal-soar",
  },
];

export default function Activitygrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All Activities");

  const filteredActivities =
    selectedCategory === "All Activities"
      ? ACTIVITY_PACKAGES
      : ACTIVITY_PACKAGES.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <section
      aria-label="Explore Adventure Activities"
      className="mx-auto max-w-[1920px] bg-[#F7F6EF] px-[5%] py-14 sm:py-18 md:py-24"
    >
      <div className="mb-12">
        <SectionHeading
          title="Explore Our Activities"
          titleClassName="text-[#173f32]!"
        />
      </div>

      {/* Category Filter Toolbar */}
      <div className="mb-10 py-1">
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
                    ? "border border-[#173F32] bg-[#173F32] text-[#F7F6EF]"
                    : "border border-[#A8B99A]/60 bg-[#F7F6EF] text-[#315C45] hover:border-[#315C45] hover:bg-[#E9EDE3]/70 hover:text-[#173F32]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activities Grid */}
      <MobileDragCarousel
        className="md:grid-cols-2 lg:grid-cols-3"
        gapClassName="gap-7"
      >
        {filteredActivities.map((item) => (
          <ActivityCard
            key={item.id}
            trek={item}
            theme="forest"
          />
        ))}
      </MobileDragCarousel>
    </section>
  );
}
