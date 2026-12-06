"use client";

import { useState } from "react";
import { CircleHelp, Compass, Eye, ImageIcon, List, MessageSquareText, Package, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";
import ActivityCard from "@/components/ui/ActivityCard";
import { ACTIVITIES_DATA, type ActivityDetail } from "./activityData";
import ActivityOverview from "./ActivityOverview";
import ShortItinerary from "./ShortItinerary";
import ActivityDetailedItinerary from "./ActivityDetailedItinerary";
import ActivityGallery from "./ActivityGallery";
import ActivityFaq from "./ActivityFaq";
import ActivityCostSidebar from "./ActivityCostSidebar";
import ActivityInclusions from "./ActivityIncluded";
import DetailsFaqAndReviews from "../details/DetailsFaqAndReviews";
import TrekkingPackageCard from "../trekking/TrekkingPackageCard";
import DetailsSectionHeader from "../details/DetailsSectionHeader";

const SECTION_TABS = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "itinerary", label: "Short Itinerary", icon: List },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "detailed-itinerary", label: "Detailed Itinerary", icon: Compass },
  { id: "included", label: "Inclusions", icon: Package },
  { id: "faq", label: "FAQ", icon: CircleHelp },
  { id: "reviews", label: "Reviews", icon: MessageSquareText },
  { id: "related", label: "Related", icon: Compass },
];

export default function ActivityDetails({
  activity,
}: {
  activity: ActivityDetail;
}) {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div id="activity-details-section" className="w-full bg-[#F7F6EF]">
      {/* Activity title bar */}
      <div className="border-b border-[#A8B99A]/40 bg-[#F7F6EF]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:min-h-[76px] md:flex-row md:items-center md:justify-between lg:px-8">
          <h2 className="font-oswald text-2xl font-bold leading-tight text-[#173F32] sm:text-3xl">
            {activity.title}
          </h2>
          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-7">
            <span className="inline-flex items-center gap-2 whitespace-nowrap font-sans text-sm text-[#315C45]">
              <span className="flex items-center gap-0.5" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className="h-4 w-4 fill-[#fdbe01] text-[#fdbe01]"
                  />
                ))}
              </span>
              <span>5.0</span>
            </span>
            <Button
              href="/booking"
              variant="primary"
              size="sm"
              arrow
              className="h-12! shrink-0 border-[#173F32]! bg-[#173F32]! px-6! font-semibold! 
              text-[#F7F6EF]! hover:text-[#173F32]! hover:border-[#315C45]! hover:bg-[#315C45]!"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>

      {/* Sticky section navigation */}
      <div className="sticky top-0 z-20 border-b border-[#A8B99A]/40 bg-[#E9EDE3]">
        <nav
          aria-label="Activity sections"
          className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8"
        >
          {SECTION_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToSection(tab.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F32] sm:px-4 ${
                  isActive
                    ? "bg-[#173F32] text-[#F7F6EF]"
                    : "text-[#315C45] hover:bg-[#173F32]/10 hover:text-[#173F32]"
                }`}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-16 lg:col-span-8">
            <ActivityOverview activity={activity} />
            <ShortItinerary items={activity.itinerary} />
            <ActivityGallery images={activity.gallery} />
            <ActivityDetailedItinerary />
            <ActivityInclusions/>
            <ActivityFaq />
          </div>

          <ActivityCostSidebar activity={activity} />
        </div>
      </div>

      <section
        id="related"
        aria-label="Related Activities"
        className="mx-auto max-w-7xl border-t border-[#A8B99A]/40 px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8">
          <h2 className="font-sans text-3xl font-bold tracking-tight text-[#173F32] sm:text-4xl">
            Related Activities
          </h2>
        </div>

        <MobileDragCarousel
          className="md:grid-cols-2 lg:grid-cols-3"
          gapClassName="gap-6"
        >
          {ACTIVITIES_DATA.filter((item) => item.slug !== activity.slug).map((item) => (
            <ActivityCard
              key={item.slug}
              theme="forest"
              trek={{
                id: item.slug,
                title: item.title,
                location: item.location,
                category: item.duration,
                image: item.heroImage,
                description: item.subtitle,
                attractions: item.highlights,
                href: `/activities/${item.slug}`,
              }}
            />
          ))}
        </MobileDragCarousel>
      </section>
    </div>
  );
}
