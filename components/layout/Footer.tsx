"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faTiktok,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { leftNavGroups, rightNavLinks } from "./header/navData";
import { WebxLogoSparkles } from "@/components/logo/webx-logo-sparkles";

const menuLinks = [
  { label: "Home", href: "/" },
  ...leftNavGroups.map(({ label, href }) => ({ label, href })),
];

const navigationLinks = rightNavLinks;

const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/9779865539323", icon: faWhatsapp },
  { label: "Instagram", href: "https://www.instagram.com/threediamondadventurespvtltd/", icon: faInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/@threediamondsdventures", icon: faTiktok },
  { label: "Facebook", href: "https://www.facebook.com/skylinetrekkingpvtltd", icon: faFacebook },
];

const affiliations = [
  {
    name: "Ministry of Culture, Tourism and Civil Aviation",
    image: "/images/ministry.webp",
  },
  {
    name: "Nepal Mountaineering Association",
    image: "/images/image.webp",
  },
  {
    name: "Trekking Agencies' Association of Nepal",
    image: "/images/images.webp",
  },
  {
    name: "Nepal Toursim Board",
    image: "/logo/ntb.jpg",
  },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        {title}
      </h2>
      <ul className="space-y-3">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="font-sans text-sm text-slate-700 transition-colors hover:text-primary"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/contact") {
    return null;
  }

  const isActivitiesPage = pathname.startsWith("/activities");

  return (
    <footer className="relative isolate flex flex-col justify-between border-t border-slate-400/30 overflow-hidden bg-white text-slate-800 md:min-h-svh">
      {/* Top Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 pt-12 pb-8 sm:px-[5%] sm:pt-16 sm:pb-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
                Three Diamond Adventures
              </span>
            </Link>

            <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-slate-600 sm:mt-4">
              Licensed Sherpa-led treks, high-altitude expeditions, and
              tailor-made Himalayan journeys across Nepal.
            </p>

            {/* Social Icons */}
            <ul className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-400/80 hover:text-primary"
                  >
                    <FontAwesomeIcon
                      icon={icon}
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                  </a>
                </li>
              ))}
            </ul>

            {/* Associated With */}
            <div className="mt-6 sm:mt-8">
              <h2 className="mb-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:mb-4">
                Associated With
              </h2>
              <div className="flex items-center gap-6 sm:grid sm:max-w-lg sm:grid-cols-4 sm:items-start sm:gap-5">
                {affiliations.map(({ name, image }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center text-center sm:gap-2"
                  >
                    <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12 md:h-14 md:w-14">
                      <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="(min-width: 768px) 56px, (min-width: 640px) 48px, 44px"
                        className="object-contain"
                      />
                    </div>
                    <p className="hidden font-sans text-[11px] leading-snug text-slate-600 sm:block">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Menu & Navigation Links (2 columns side-by-side on mobile) */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 md:contents">
            <div className="md:col-span-2">
              <FooterColumn title="Menu" links={menuLinks} />
            </div>

            <div className="md:col-span-2">
              <FooterColumn title="Navigation" links={navigationLinks} />
            </div>
          </div>

          {/* Contact Info */}
          <div className="min-w-0 md:col-span-3">
            <h2 className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Contact Info
            </h2>
            <ul className="space-y-3 font-sans text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faPhone}
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-primary"
                />
                <a href="tel:+9779860107268" className="hover:text-primary">
                  +977 986-0107268
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  aria-hidden="true"
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-primary"
                />
                <span className="flex min-w-0 flex-col gap-1 break-words">
                  <a
                    href="mailto:info@threediamondadventures.com"
                    className="hover:text-primary"
                  >
                    info@threediamondadventures.com
                  </a>
                  <a
                    href="mailto:booking@threediamondadventures.com"
                    className="hover:text-primary"
                  >
                    booking@threediamondadventures.com
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faClock}
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-primary"
                />
                <span>Working hours: Everyday</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Illustrated Landscape Background + Bottom Copyright Bar */}
      <div className="relative mt-auto flex min-h-56 w-full flex-1 flex-col justify-end overflow-hidden sm:min-h-80 md:min-h-104 lg:min-h-110">
        <Image
          src={
            isActivitiesPage
              ? "/images/activity-footer.webp"
              : "/home/footer (2).webp"
          }
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className={`pointer-events-none object-cover ${
            isActivitiesPage ? "object-center" : "object-bottom"
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-white via-white/60 to-transparent sm:h-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/80 via-black/45 to-transparent"
        />

        {/* Bottom Utility Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-col items-center justify-between gap-3 border-t border-white/20 px-5 pt-5 pb-6 text-center font-sans text-xs font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] sm:flex-row sm:px-[5%] sm:text-left sm:text-sm">
          <p>© 2026 Three Diamond Adventures. All rights reserved.</p>

          <a
            href="https://webxnepal.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-wrap items-center justify-center gap-2.5 text-white transition-opacity hover:opacity-90 sm:gap-3"
          >
            <span>Designed and developed by</span>
            <WebxLogoSparkles logoSrc="/logo/webx-logo.svg" width={72} />
          </a>
        </div>
      </div>
    </footer>
  );
}
