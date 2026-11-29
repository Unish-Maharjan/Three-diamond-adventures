"use client";

import { useEffect, useState } from "react";
import {
  Backpack,
  CircleHelp,
  Eye,
  FileText,
  List,
  MessageSquareText,
  Mountain,
  Package,
  Star,
  Sun,
  Zap,
} from "lucide-react";
import Button from "@/components/ui/Button";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";
import TrekkingPackageCard from "@/components/trekking/TrekkingPackageCard";
import DetailsFaqAndReviews from "./DetailsFaqAndReviews";
import DetailsGearAndSeasons from "./DetailsGearAndSeasons";
import DetailsInclusions from "./DetailsInclusions";
import DetailsItinerary from "./DetailsItinerary";
import { InquiryModal, RouteMapModal } from "./DetailsModals";
import DetailsOverview from "./DetailsOverview";
import DetailsSectionHeader from "./DetailsSectionHeader";
import DetailsSidebar from "./DetailsSidebar";
import { RELATED_TREKS } from "./everestData";

const SECTION_TABS = [
  { id: "highlights", target: "highlights", label: "Highlights", icon: Zap },
  { id: "overview", target: "overview", label: "Overview", icon: Eye },
  { id: "itinerary", target: "itinerary", label: "Itinerary", icon: List },
  { id: "preparation", target: "gear", label: "Preparation", icon: Mountain },
  { id: "inclusions", target: "included", label: "Inclusions", icon: Package },
  { id: "gear", target: "gear", label: "Gear", icon: Backpack },
  { id: "seasons", target: "seasons", label: "Seasons", icon: Sun },
  { id: "faq", target: "faq", label: "FAQ", icon: CircleHelp },
  { id: "conclusion", target: "conclusion", label: "Conclusion", icon: FileText },
  { id: "reviews", target: "reviews", label: "Reviews", icon: MessageSquareText },
];

export default function TrekDetails() {
  const [activeTab, setActiveTab] = useState("highlights");
  const [mapOpen, setMapOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  useEffect(() => {
    const sections = [
      ...new Set(
        SECTION_TABS.map(({ target }) => document.getElementById(target)).filter(
          (section): section is HTMLElement => section !== null,
        ),
      ),
    ];

    const observer = new IntersectionObserver(
      () => {
        const marker = 132;
        const measuredSections = sections.map((section) => ({
          section,
          rect: section.getBoundingClientRect(),
        }));
        const currentSection =
          measuredSections
            .filter(({ rect }) => rect.top <= marker && rect.bottom > marker)
            .sort((a, b) => b.rect.top - a.rect.top)[0]?.section ??
          measuredSections.sort(
            (a, b) =>
              Math.abs(a.rect.top - marker) - Math.abs(b.rect.top - marker),
          )[0]?.section;

        if (!currentSection) return;

        const currentTab = SECTION_TABS.find(
          (tab) => tab.id === currentSection.id,
        ) ?? SECTION_TABS.find((tab) => tab.target === currentSection.id);
        if (currentTab) setActiveTab(currentTab.id);
      },
      { rootMargin: "-132px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (tabId: string, sectionId: string) => {
    setActiveTab(tabId);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top - 132;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const toggleCompare = (id: string) => {
    setComparedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
          ? [...prev, id]
          : prev,
    );
  };

  return (
    <div id="trek-details-section" className="w-full bg-white">
      {/* Trek title and section navigation */}
      <div className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="border-b border-slate-100">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:min-h-[76px] md:flex-row md:items-center md:justify-between lg:px-8">
            <h2 className="font-oswald text-2xl font-bold leading-tight text-primary sm:text-3xl">
              Everest Base Camp Trek
            </h2>
            <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-7">
              <button
                type="button"
                onClick={() => scrollToSection("reviews", "reviews")}
                className="inline-flex items-center gap-2 whitespace-nowrap font-sans text-sm text-sky-600 underline-offset-2 hover:underline"
              >
                <span className="flex items-center gap-0.5" aria-label="No ratings yet">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      className="h-4 w-4 fill-none text-amber-500"
                      strokeWidth={1.8}
                    />
                  ))}
                </span>
                <span>0 reviews</span>
              </button>
              <Button
                href="/booking/everest-base-camp"
                variant="primary"
                size="sm"
                arrow
                className="h-12! shrink-0 px-6! font-semibold!"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>

        <nav
          aria-label="Trek sections"
          className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto bg-slate-50 px-4 py-1.5 sm:px-6 lg:px-8"
        >
          {SECTION_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToSection(tab.id, tab.target)}
                className={`inline-flex shrink-0 items-center gap-2 px-3 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-4 ${
                  isActive
                    ? "bg-[#dce7f0] text-primary"
                    : "text-slate-700 hover:bg-white hover:text-primary"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-slate-500" strokeWidth={1.8} />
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
            <DetailsOverview />
            <DetailsItinerary />
            <DetailsInclusions />
            <DetailsGearAndSeasons />
            <DetailsFaqAndReviews />
          </div>

          <DetailsSidebar
            onOpenInquiry={() => setInquiryOpen(true)}
            onOpenMap={() => setMapOpen(true)}
          />
        </div>

        {/* Related Packages */}
        <section
          id="conclusion"
          aria-label="Related Treks"
          className="mt-20 border-t border-slate-200/80 pt-14"
        >
          <DetailsSectionHeader
            eyebrow="Continue Exploring"
            title="Related Himalayan Treks"
          />
          <MobileDragCarousel
            className="md:grid-cols-2 lg:grid-cols-3"
            gapClassName="gap-6"
          >
            {RELATED_TREKS.map((trek) => (
              <TrekkingPackageCard
                key={trek.id}
                trek={trek}
                isCompared={comparedIds.includes(trek.id)}
                onToggleCompare={toggleCompare}
              />
            ))}
          </MobileDragCarousel>
        </section>
      </div>

      {mapOpen && <RouteMapModal onClose={() => setMapOpen(false)} />}
      {inquiryOpen && <InquiryModal onClose={() => setInquiryOpen(false)} />}
    </div>
  );
}
