"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  aboutNavLinks,
  leftNavGroups,
  rightNavLinks,
  usefulInfoNavLinks,
} from "./header/navData";
import TrekkingMegaMenu from "./header/TrekkingMegaMenu";
import HeaderSearchBar from "./header/HeaderSearchBar";
import MobileNavDrawer from "./header/MobileNavDrawer";

const navUnderline =
  "relative py-2 after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#e9d33b] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 motion-reduce:after:transition-none";

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  const [scrollState, setScrollState] = useState({
    scrolled: false,
    hidden: false,
    path: pathname,
  });
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activePackageIdx, setActivePackageIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

  const isMenuOpen = menuOpenPath === pathname;
  const activeMenuGroup = leftNavGroups.find((g) => g.label === openDropdown);
  const isActivitiesPage = pathname.startsWith("/activities");
  const headerBg = isActivitiesPage ? "bg-[#173F32]" : "bg-primary";

  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);
    const isTrekDetailPage =
      pathname.startsWith("/trekking/") || pathname.startsWith("/treks/");

    const updateScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;
      const scrolled = currentY > 24;

      if (isTrekDetailPage) {
        const detailsEl = document.getElementById("trek-details-section");
        if (detailsEl) {
          const inDetailsSection = detailsEl.getBoundingClientRect().top <= 72;
          lastScrollY.current = currentY;
          setScrollState({
            scrolled,
            hidden: inDetailsSection,
            path: pathname,
          });
          return;
        }
      }

      if (currentY <= 24) {
        lastScrollY.current = currentY;
        setScrollState({ scrolled, hidden: false, path: pathname });
      } else if (delta > 6 && currentY > 80) {
        lastScrollY.current = currentY;
        setScrollState({ scrolled, hidden: true, path: pathname });
      } else if (delta < -6) {
        lastScrollY.current = currentY;
        setScrollState({ scrolled, hidden: false, path: pathname });
      } else {
        setScrollState((prev) =>
          prev.scrolled === scrolled && prev.path === pathname
            ? prev
            : { ...prev, scrolled, path: pathname },
        );
      }
    };

    const rafId = requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
        setSearchOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMenuOpenPath(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isMenuOpen]);

  const isSamePath = scrollState.path === pathname;
  const isScrolled = isSamePath ? scrollState.scrolled : false;
  const isHidden =
    isSamePath && !isMenuOpen && !searchOpen && !openDropdown
      ? scrollState.hidden
      : false;

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpenPath(null);
    setSearchOpen(false);
  };

  const handleOpenDropdown = (label: string) => {
    setSearchOpen(false);
    setOpenDropdown(label);
    setActiveCategoryIdx(0);
    setActivePackageIdx(0);
  };

  return (
    <>
      {(openDropdown !== null || isMenuOpen) && (
        <div
          aria-hidden="true"
          onClick={closeAll}
          className="fixed inset-0 z-30 bg-slate-950/25 backdrop-blur-sm transition-opacity duration-200"
        />
      )}

      <header
        ref={headerRef}
      onMouseLeave={() => setOpenDropdown(null)}
      className={`fixed inset-x-0 top-0 z-40 text-white will-change-transform transition-[translate,opacity,background-color,box-shadow] ease-in-out ${
        isScrolled ||
        isMenuOpen ||
        searchOpen ||
        openDropdown !== null ||
        pathname.startsWith("/blogs") ||
        pathname.startsWith("/team")
          ? `${headerBg} shadow-md`
          : "bg-transparent"
      } ${
        isHidden
          ? "-translate-y-full opacity-0 pointer-events-none duration-1000"
          : "translate-y-0 opacity-100 duration-700"
      }`}
    >
      <div className="relative mx-auto flex h-14 max-w-[1920px] items-center justify-between px-[5%] sm:h-16 lg:grid lg:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        {/* Logo: left on mobile, aligned with the desktop grid on lg+ */}
        <Link
          href="/"
          aria-label="Three Diamond Adventures home"
          onClick={closeAll}
          className="absolute left-[5%] flex h-14 w-14 shrink-0 items-center justify-center transition-opacity hover:opacity-90 sm:h-16 sm:w-16 lg:relative lg:left-auto lg:justify-self-start lg:h-[4.5rem] lg:w-[4.5rem]"
        >
          <Image
            src="/logo/logo-3.png"
            alt="Three Diamond Adventures"
            fill
            priority
            sizes="(min-width: 1024px) 72px, (min-width: 640px) 64px, 56px"
            className="object-contain object-left drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] lg:object-center"
          />
        </Link>

        {/* Middle: all navigation links (desktop) */}
        <div className="hidden items-center justify-center gap-4 lg:flex xl:gap-7">
          <nav
            aria-label="Primary categories"
            className="flex items-center gap-4 whitespace-nowrap xl:gap-7"
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={closeAll}
              onMouseEnter={() => setOpenDropdown(null)}
              className={`${navUnderline} text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors hover:text-[#e9d33b] xl:text-xs ${
                pathname === "/" ? "text-[#e9d33b]" : "text-white/95"
              }`}
            >
              Home
            </Link>
            {leftNavGroups.map((group) => {
              const isOpen = openDropdown === group.label;
              const isActive = pathname === group.href;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => handleOpenDropdown(group.label)}
                >
                  <Link
                    href={group.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeAll}
                    className={`${navUnderline} inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors hover:text-[#e9d33b] xl:text-xs ${
                      isOpen || isActive ? "text-[#e9d33b]" : "text-white/95"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          <nav
            aria-label="Company links"
            onMouseEnter={() => setOpenDropdown(null)}
            className="flex items-center gap-4 whitespace-nowrap xl:gap-7"
          >
            <div
              className="relative"
              onMouseEnter={() => handleOpenDropdown("About")}
            >
              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
                onClick={closeAll}
                className={`${navUnderline} inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors hover:text-[#e9d33b] xl:text-xs ${
                  aboutNavLinks.some((link) => pathname === link.href) ||
                  openDropdown === "About"
                    ? "text-[#e9d33b]"
                    : "text-white/95"
                }`}
              >
                About Us
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "About" ? "rotate-180" : ""
                  }`}
                />
              </Link>
              {openDropdown === "About" && (
                <div
                  className={`absolute left-0 top-full z-50 mt-2 min-w-44 border border-white/10 ${headerBg} p-2 shadow-xl`}
                >
                  {aboutNavLinks.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={closeAll}
                      className="block  px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/10 hover:text-[#e9d33b]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => handleOpenDropdown("Useful Info")}
            >
              <button
                type="button"
                onClick={() =>
                  openDropdown === "Useful Info"
                    ? setOpenDropdown(null)
                    : handleOpenDropdown("Useful Info")
                }
                aria-expanded={openDropdown === "Useful Info"}
                aria-haspopup="true"
                className={`${navUnderline} inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors hover:text-[#e9d33b] xl:text-xs ${
                  usefulInfoNavLinks.some((link) => pathname === link.href) ||
                  openDropdown === "Useful Info"
                    ? "text-[#e9d33b]"
                    : "text-white/95"
                }`}
              >
                Useful Info
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "Useful Info" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "Useful Info" && (
                <div
                  className={`absolute left-0 top-full z-50 mt-2 min-w-60 border border-white/10 ${headerBg} p-2 shadow-xl`}
                >
                  {usefulInfoNavLinks.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={closeAll}
                      className="block px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/10 hover:text-[#e9d33b]"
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
                  onClick={closeAll}
                  className={`${navUnderline} text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors hover:text-[#e9d33b] xl:text-xs ${
                    active ? "text-[#e9d33b]" : "text-white/95"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: search, customize trip CTA, and mobile menu button */}
        <div className="ml-auto flex items-center justify-end  gap-3 lg:ml-0 xl:gap-4">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              setMenuOpenPath(null);
              setSearchOpen((prev) => !prev);
            }}
            aria-expanded={searchOpen}
            aria-pressed={searchOpen}
            aria-label={searchOpen ? "Close search" : "Open search"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-white/95 transition-colors hover:bg-white/10 hover:text-[#e9d33b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              searchOpen ? "bg-white/15 text-[#e9d33b]" : ""
            }`}
          >
            {searchOpen ? (
              <X aria-hidden="true" className="h-[18px] w-[18px]" />
            ) : (
              <Search aria-hidden="true" className="h-[18px] w-[18px]" />
            )}
          </button>

          <Button
            href="/customize-trip"
            variant="primary"
            size="sm"
            onClick={closeAll}
            className={`hidden! h-9! border border-white px-4! text-[11px]! font-semibold! uppercase! tracking-[0.07em]! lg:inline-flex! ${
              isActivitiesPage
                ? "bg-[#173F32]! hover:bg-[#315C45]!"
                : ""
            }`}
          >
            Customize Trip
          </Button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMenuOpenPath((prev) => (prev === pathname ? null : pathname));
            }}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center text-white transition-colors hover:text-[#e9d33b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
          >
            {isMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {activeMenuGroup && (
        <TrekkingMegaMenu
          menu={activeMenuGroup}
          activeCategoryIdx={activeCategoryIdx}
          activePackageIdx={activePackageIdx}
          bgClass={headerBg}
          onSelectCategory={(idx) => {
            setActiveCategoryIdx(idx);
            setActivePackageIdx(0);
          }}
          onSelectPackage={setActivePackageIdx}
          onClose={closeAll}
        />
      )}

      {searchOpen && (
        <HeaderSearchBar bgClass={headerBg} onClose={() => setSearchOpen(false)} />
      )}

      <MobileNavDrawer
        isOpen={isMenuOpen}
        pathname={pathname}
        bgClass={headerBg}
        onClose={closeAll}
      />
    </header>
    </>
  );
}
