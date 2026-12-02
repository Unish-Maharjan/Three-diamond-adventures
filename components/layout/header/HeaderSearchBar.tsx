"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

interface HeaderSearchBarProps {
  bgClass?: string;
  onClose: () => void;
}

const ADVENTURES = [
  {
    title: "Everest Base Camp Trek",
    category: "Himalayan Icons",
    image: "/home/product/product-4.webp",
    href: "/trekking/everest-base-camp",
  },
  {
    title: "Annapurna Circuit Trek",
    category: "Himalayan Icons",
    image: "/home/product/product-1.webp",
    href: "/trekking/annapurna-sanctuary",
  },
  {
    title: "Mardi Himal Ridge Trek",
    category: "Scenic Escapes",
    image: "/home/countries/nepal.webp",
    href: "/trekking/mardi-himal-ridge",
  },
  {
    title: "Manaslu & Tsum Valley",
    category: "Sacred & Cultural",
    image: "/about/ourstory/story-2.webp",
    href: "/trekking/manaslu-tsum-valley",
  },
  {
    title: "Mt. Everest South Col",
    category: "8000m Expeditions",
    image: "/home/product/product-2.webp",
    href: "/expedition",
  },
  {
    title: "Sarangkot Paragliding",
    category: "Paragliding",
    image: "/home/adventure/para.webp",
    href: "/activities",
  },
];

export default function HeaderSearchBar({
  bgClass = "bg-primary",
  onClose,
}: HeaderSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();
  const displayedAdventures = trimmed
    ? ADVENTURES.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed),
      ).slice(0, 4)
    : ADVENTURES.slice(0, 4);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const firstMatch = displayedAdventures[0];
    onClose();
    router.push(firstMatch ? firstMatch.href : "/trekking");
  };

  return (
    <div className={`absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-white/15 ${bgClass} px-[5%] py-5 text-white shadow-2xl sm:static sm:z-auto sm:max-h-none sm:overflow-visible sm:overscroll-auto sm:py-7`}>
      <div className="mx-auto max-w-[1920px]">
        {/* Top Row: Heading + Search Input */}
          <div className="flex flex-col gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pb-6">
          <div>
            <h2 className="font-oswald text-xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              Find Your Next Adventure
            </h2>
            <p className="mt-1 font-sans text-xs leading-relaxed text-white/75 sm:text-sm">
              Your next unforgettable journey through Nepal starts here.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="flex min-h-12 w-full items-center gap-3 border border-white/25 bg-white/10 px-4 py-3 transition-colors focus-within:border-white/60 focus-within:bg-white/15 sm:w-80 sm:py-2.5 lg:w-96"
          >
            <Search
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-white/70"
            />
            <input
              type="search"
              name="q"
              aria-label="Search adventures"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              placeholder="Where do you want to go?"
              className="w-full bg-transparent font-sans text-base text-white placeholder:text-white/60 focus:outline-none sm:text-sm"
            />
          </form>
        </div>

        {/* Popular / Matching Adventures */}
        <div className="pt-4 sm:pt-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-sans text-xs font-semibold text-white">
              {trimmed ? "Matching Adventures" : "Popular Adventures"}
            </p>
            <span className="font-sans text-xs text-white/60">
              Start exploring
            </span>
          </div>

          {displayedAdventures.length === 0 ? (
            <p className="py-6 text-center font-sans text-sm text-white/75">
              No matching adventures found. Try searching for Everest,
              Annapurna, Manaslu, or Paragliding.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {displayedAdventures.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center gap-3.5 border border-white/15 bg-white/10 p-3 transition-colors hover:border-white/35 hover:bg-white/15"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-oswald text-sm font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-xs text-white/70">
                      {item.category}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
