"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import type { MegaMenuGroup } from "./navData";

interface TrekkingMegaMenuProps {
  menu: MegaMenuGroup;
  activeCategoryIdx: number;
  activePackageIdx: number;
  bgClass?: string;
  onSelectCategory: (idx: number) => void;
  onSelectPackage: (idx: number) => void;
  onClose: () => void;
}

const getMenuRowClass = (
  isActive: boolean,
  activeBold = "font-semibold",
  inactiveWeight = "font-medium",
) =>
  `flex items-center justify-between gap-3 rounded-none px-4 py-2.5 text-sm transition-all duration-300 ease-out ${
    isActive
      ? `bg-white/12 ${activeBold} text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]`
      : `${inactiveWeight} text-white/75 hover:bg-white/6 hover:text-white`
  }`;

export default function TrekkingMegaMenu({
  menu,
  activeCategoryIdx,
  activePackageIdx,
  bgClass = "bg-primary",
  onSelectCategory,
  onSelectPackage,
  onClose,
}: TrekkingMegaMenuProps) {
  const activeCategory = menu.categories[activeCategoryIdx] ?? menu.categories[0];
  const categoryHref = menu.label === "Trekking" ? "/trekking" : activeCategory.href;

  return (
    <div className={`hidden border-t border-white/15 ${bgClass} text-white shadow-2xl lg:block`}>
      <div className="mx-auto grid max-w-[1920px] grid-cols-[240px_1fr_340px] gap-8 px-[5%] py-8 xl:grid-cols-[270px_1fr_400px] xl:gap-12 xl:py-9">
        {/* Column 1: Categories / Regions */}
        <div className="border-r border-white/15 pr-6">
          <p className="mb-4 font-oswald text-base font-bold uppercase tracking-wide text-[#e9d33b]">
            {menu.leftHeading}
          </p>
          <ul className="space-y-1">
            {menu.categories.map((category, idx) => {
              const isActive = idx === activeCategoryIdx;
              return (
                <li key={category.name}>
                  <Link
                    href={menu.label === "Trekking" ? "/trekking" : category.href}
                    onClick={onClose}
                    onMouseEnter={() => onSelectCategory(idx)}
                    onFocus={() => onSelectCategory(idx)}
                    className={getMenuRowClass(isActive)}
                  >
                    <span className="leading-snug">{category.name}</span>
                    {isActive && (
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#e9d33b]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 2: Packages for the active category */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="mb-4 font-oswald text-base font-bold uppercase tracking-wide text-[#e9d33b]">
              {menu.rightHeading}
            </p>
            <ul className="space-y-1">
              {activeCategory.packages.map((pkg, idx) => {
                const isActive = idx === activePackageIdx;
                return (
                  <li key={pkg.label}>
                    <Link
                      href={
                        menu.label === "Trekking"
                          ? `/trekking/${pkg.label
                              .toLowerCase()
                              .normalize("NFKD")
                              .replace(/[\u0300-\u036f]/g, "")
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/^-|-$/g, "")}`
                          : pkg.href
                      }
                      onClick={onClose}
                      onMouseEnter={() => onSelectPackage(idx)}
                      onFocus={() => onSelectPackage(idx)}
                      className={getMenuRowClass(
                        isActive,
                        "font-semibold",
                        "font-normal",
                      )}
                    >
                      <span className="truncate">{pkg.label}</span>
                      {isActive && (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#e9d33b]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              href={menu.viewAllHref}
              variant="primary-inverse"
              size="sm"
              arrow
              className="hover:border hover:border-white"
              onClick={onClose}
            >
              View all
            </Button>
          </div>
        </div>

        {/* Column 3: Featured Category Visual Card */}
        <Link
          href={categoryHref}
          onClick={onClose}
          className="group relative block aspect-[16/10] w-full overflow-hidden rounded-none bg-slate-900 shadow-lg ring-1 ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Image
            key={activeCategory.image}
            src={activeCategory.image}
            alt={activeCategory.name}
            fill
            sizes="(min-width: 1280px) 400px, 340px"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 text-white">
            <span className="font-sans text-base font-semibold tracking-tight sm:text-lg">
              Explore {activeCategory.name}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </Link>
      </div>
    </div>
  );
}
