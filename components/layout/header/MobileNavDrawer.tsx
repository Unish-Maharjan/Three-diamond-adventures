"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ChevronDown, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { aboutNavLinks, leftNavGroups, rightNavLinks } from "./navData";

interface MobileNavDrawerProps {
  isOpen: boolean;
  pathname: string;
  bgClass?: string;
  socialLinks?: { label: string; href: string; icon: ReactNode }[];
  onClose: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  pathname,
  bgClass = "bg-primary",
  socialLinks = [],
  onClose,
}: MobileNavDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const aboutExpanded = expandedGroup === "About";

  return (
    <div
      id="mobile-navigation"
      className={`overflow-hidden border-t border-white/10 ${bgClass} transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
        isOpen
          ? "max-h-[80svh] overflow-y-auto opacity-100"
          : "pointer-events-none max-h-0 opacity-0"
      }`}
    >
      <nav
        aria-label="Mobile navigation"
        className="flex flex-col gap-1 px-[5%] py-5"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={onClose}
          className={`border-b border-white/10 px-2 py-2.5 pb-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#e9d33b] ${
            pathname === "/" ? "text-[#e9d33b]" : "text-white/95"
          }`}
        >
          Home
        </Link>
        {leftNavGroups.map((group) => {
          const expanded = expandedGroup === group.label;
          return (
            <div key={group.label} className="border-b border-white/10 pb-1">
              <div className="flex w-full items-center justify-between">
                <Link
                  href={group.href}
                  aria-current={pathname === group.href ? "page" : undefined}
                  onClick={onClose}
                  className={`flex-1 px-2 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#e9d33b] ${
                    pathname === group.href ? "text-[#e9d33b]" : "text-white/95"
                  }`}
                >
                  {group.label}
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedGroup((prev) =>
                      prev === group.label ? null : group.label,
                    )
                  }
                  aria-expanded={expanded}
                  aria-label={`Toggle ${group.label} submenu`}
                  className="p-2.5 text-white/80 hover:text-[#e9d33b]"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-200 ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {expanded && (
                <div className="mb-2 flex flex-col gap-1 pl-4">
                  {group.categories.map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      onClick={onClose}
                      className="rounded-md px-2 py-1.5 text-xs font-medium uppercase tracking-wide text-white/80 hover:text-[#e9d33b]"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className="border-b border-white/10 pb-1">
          <div className="flex w-full items-center justify-between">
            <Link
              href="/about"
              aria-current={pathname === "/about" ? "page" : undefined}
              onClick={onClose}
              className={`flex-1 px-2 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#e9d33b] ${
                pathname === "/about" ? "text-[#e9d33b]" : "text-white/95"
              }`}
            >
              About
            </Link>
            <button
              type="button"
              onClick={() =>
                setExpandedGroup((prev) => (prev === "About" ? null : "About"))
              }
              aria-expanded={aboutExpanded}
              aria-label="Toggle About submenu"
              className="p-2.5 text-white/80 hover:text-[#e9d33b]"
            >
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  aboutExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
          {aboutExpanded && (
            <div className="mb-2 flex flex-col gap-1 pl-4">
              {aboutNavLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={onClose}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium uppercase tracking-wide transition-colors hover:text-[#e9d33b] ${
                    pathname === href ? "text-[#e9d33b]" : "text-white/80"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {rightNavLinks.map(({ label, href }) => {
          const active = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={onClose}
              className={`rounded-md px-2 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 ${
                active ? "text-[#e9d33b]" : "text-white/95"
              }`}
            >
              {label}
            </Link>
          );
        })}

        <Button
          href="/customize-trip"
          variant="outline-light"
          size="md"
          fullWidth
          onClick={onClose}
          className="mt-3"
        >
          Customize Trip
        </Button>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-sm text-white">
          <a
            href="tel:+9779860107268"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#C6A76B]"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span>+977 XXX-XXXXXXX</span>
          </a>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white transition-colors hover:text-[#C6A76B]"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
