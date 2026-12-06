"use client";

import { useEffect, useState } from "react";
import {
  Backpack,
  BookOpen,
  CalendarDays,
  CircleHelp,
  ClipboardCheck,
  CloudSun,
  Info,
  List,
  Mountain,
  Route,
  Sparkles,
  Star,
} from "lucide-react";
import Button from "@/components/ui/Button";
import MobileDragCarousel from "@/components/home/MobileDragCarousel";
import TrekkingPackageCard from "@/components/trekking/TrekkingPackageCard";
import DetailsFaqAndReviews from "./DetailsFaqAndReviews";
import DetailsGearAndSeasons from "./TripRequirements";
import DetailsInclusions from "./TripInclusions";
import DetailsItinerary from "./ShortItenary";
import DetailedItinerary from "./DetailedItinerary";
import DatesAvailability from "./DatesAvailability";
import { InquiryModal, RouteMapModal } from "./DetailsModals";
import DetailsOverview from "./TripOverview";
import DetailsSectionHeader from "./DetailsSectionHeader";
import DetailsSidebar from "./DetailsSidebar";
import { RELATED_TREKS } from "./everestData";
import TripSeasons from "./TripSeasons";

const SECTION_TABS = [
  { id: "overview", target: "overview", label: "Overview", icon: Info },
  { id: "highlights", target: "highlights", label: "Highlights", icon: Sparkles },
  { id: "itinerary", target: "itinerary", label: "Short Itinerary", icon: List },
  { id: "availability", target: "availability", label: "Availability", icon: CalendarDays },
  { id: "detailed-itinerary", target: "detailed-itinerary", label: "Itinerary", icon: Route },
  { id: "included", target: "included", label: "Inclusions", icon: ClipboardCheck },
  { id: "gear", target: "gear", label: "Gear", icon: Backpack },
  { id: "seasons", target: "seasons", label: "Seasons", icon: CloudSun },
  { id: "faq", target: "faq", label: "FAQ", icon: CircleHelp },
  { id: "reviews", target: "reviews", label: "Reviews", icon: Star },
  { id: "resources", target: "resources", label: "Resources", icon: BookOpen },
  { id: "conclusion", target: "conclusion", label: "Related", icon: Mountain },
];

export default function TrekDetails() {
  const [activeTab, setActiveTab] = useState("overview");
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
        const marker = 72;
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

        const currentTab =
          SECTION_TABS.find((tab) => tab.id === currentSection.id) ??
          SECTION_TABS.find((tab) => tab.target === currentSection.id);
        if (currentTab) setActiveTab(currentTab.id);
      },
      { rootMargin: "-72px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (tabId: string, sectionId: string) => {
    setActiveTab(tabId);
    const el = document.getElementById(sectionId);
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top - 72;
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
      {/* Trek title */}
      <div className="border-b border-slate-100 bg-white">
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
                    className="h-4 w-4 fill-none text-[#fdbe01]"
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

      {/* Sticky section navigation */}
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50">
        <nav
          aria-label="Trek sections"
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
                onClick={() => scrollToSection(tab.id, tab.target)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-2 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-4 ${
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
            <DatesAvailability />
            <DetailedItinerary />
            <DetailsInclusions />
            <DetailsGearAndSeasons />
            <TripSeasons/>
            <DetailsFaqAndReviews />
          </div>

          <DetailsSidebar
            onOpenInquiry={() => setInquiryOpen(true)}
            onOpenMap={() => setMapOpen(true)}
          />
        </div>

        {/* Trip Resources */}
        <section
          id="resources"
          aria-labelledby="trip-resources-heading"
          className="mt-20 scroll-mt-24 border-t border-slate-200/80 pt-14"
        >
          <div className="mb-6">
            <h2
              id="trip-resources-heading"
              className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl"
            >
              Trip Resources
            </h2>
            <p className="mt-1.5 font-sans text-sm text-slate-600">
              Essential packing guides, route profiles, and permit checklists for your Everest Base Camp preparation.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                title: "Gear Guide Book",
                meta: "Layering, footwear & cold-weather checklist · 12 pages",
              },
              {
                title: "Trip Brochure",
                meta: "Day-by-day route map & elevation profile · 8 pages",
              },
              {
                title: "Altitude & Safety Guide",
                meta: "Acclimatization schedule & pulse oximeter protocol · 6 pages",
              },
              {
                title: "Permit & Visa Checklist",
                meta: "TIMS, Sagarmatha National Park & Lukla flight notes · 4 pages",
              },
            ].map((resource) => (
              <div
                key={resource.title}
                className="flex items-center gap-4 rounded-lg border border-slate-200/80 bg-white px-5 py-4 shadow-xs transition-colors hover:border-slate-300"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 44"
                  className="h-11 w-9 shrink-0"
                >
                  <path
                    d="M4 0h20l12 12v28a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Z"
                    fill="#F1F5F9"
                  />
                  <path d="M24 0l12 12H26a2 2 0 0 1-2-2V0Z" fill="#CBD5E1" />
                  <rect x="4" y="21" width="28" height="12" rx="2" fill="#DC2626" />
                  <text
                    x="18"
                    y="30"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    PDF
                  </text>
                </svg>
                <div>
                  <p className="font-sans text-sm font-semibold text-primary sm:text-base">
                    {resource.title}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-slate-500">
                    {resource.meta}
                  </p>
                  <span className="mt-1 inline-block font-sans text-xs font-medium text-sky-600 underline underline-offset-2">
                    Get PDF
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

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
