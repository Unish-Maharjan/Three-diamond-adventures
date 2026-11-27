"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  linkedin?: string;
  email?: string;
}

const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: "unish-maharjan",
    name: "Unish Maharjan",
    role: "Founder & CEO",
    image: "/team/man.jpg",
    bio: "With a deep love for the Himalayas, Unish founded Three Diamond Adventures to share the beauty of Nepal with the world.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "riya-shrestha",
    name: "Riya Shrestha",
    role: "Co-Founder & COO",
    image: "/team/women.jpg",
    bio: "Riya brings her expertise in travel management and a passion for responsible tourism to our team.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "suman-gurung",
    name: "Suman Gurung",
    role: "Head Guide",
    image: "/team/man.jpg",
    bio: "An experienced trekker and licensed guide, Suman leads our expeditions with safety and care.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
];

const GUIDES_TEAM: TeamMember[] = [
  {
    id: "mingma-sherpa",
    name: "Mingma Sherpa",
    role: "Senior Guide",
    image: "/team/man.jpg",
  },
  {
    id: "dawa-tamang",
    name: "Dawa Tamang",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "pema-sherpa",
    name: "Pema Sherpa",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "pasang-bhote",
    name: "Pasang Bhote",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
];

const SUPPORT_TEAM: TeamMember[] = [
  {
    id: "sanjay-thapa",
    name: "Sanjay Thapa",
    role: "Operations Manager",
    image: "/team/man.jpg",
  },
  {
    id: "anita-karki",
    name: "Anita Karki",
    role: "Travel Coordinator",
    image: "/team/women.jpg",
  },
  {
    id: "ramesh-gurung",
    name: "Ramesh Gurung",
    role: "Logistics Manager",
    image: "/team/man.jpg",
  },
  {
    id: "kamal-rai",
    name: "Kamal Rai",
    role: "Customer Support",
    image: "/team/man.jpg",
  },
];

function SectionHeading({
  title,
  subtitle,
  showIcon = false,
}: {
  title: string;
  subtitle: string;
  showIcon?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
 
        <div className="mx-auto flex max-w-xl items-center justify-center gap-4">
          <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl">
            {title}
          </h2>
   
        </div>

      <p className="mt-2 font-sans text-sm text-slate-600 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}

function TeamCard({
  member,
  variant = "compact",
}: {
  member: TeamMember;
  variant?: "leadership" | "compact";
}) {
  const isLeadership = variant === "leadership";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div
        className={`relative w-full overflow-hidden bg-slate-100 ${
          isLeadership ? "aspect-4/5" : "aspect-3/4"
        }`}
      >
        <Image
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          fill
          sizes={
            isLeadership
              ? "(min-width: 768px) 33vw, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          className="team-parallax-image scale-110 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.15] motion-reduce:transition-none motion-reduce:group-hover:scale-110"
        />
      </div>

      {isLeadership ? (
        <div className="flex flex-1 flex-col p-5 text-center">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6A76B]">
            {member.role}
          </span>
          <h3 className="mt-1 font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
            {member.name}
          </h3>
          {member.bio && (
            <p className="mt-2.5 font-sans text-sm leading-relaxed text-slate-600">
              {member.bio}
            </p>
          )}
          <div className="mt-auto flex items-center justify-center gap-3 pt-5">
            {member.linkedin && (
              <Link
                href={member.linkedin}
                aria-label={`${member.name} LinkedIn`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-primary transition-colors hover:border-slate-400/80 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </Link>
            )}
            {member.email && (
              <Link
                href={member.email}
                aria-label={`Email ${member.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-primary transition-colors hover:border-slate-400/80 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B]"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 text-center">
          <h3 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
            {member.name}
          </h3>
          <p className="mt-0.5 font-sans text-xs font-medium text-slate-500">
            {member.role}
          </p>
        </div>
      )}
    </article>
  );
}

export default function Teams() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLImageElement>(".team-parallax-image").forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement ?? image,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our Team"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-360 space-y-16 px-4 sm:px-6 lg:space-y-20 lg:px-8">
        {/* Our Leadership */}
        <div>
          <SectionHeading
            title="Our Leadership"
            subtitle="Guiding our vision and ensuring every journey is exceptional."
            showIcon
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {LEADERSHIP_TEAM.map((member) => (
              <TeamCard
                key={member.id}
                member={member}
                variant="leadership"
              />
            ))}
          </div>
        </div>

        {/* Our Guides */}
        <div>
          <SectionHeading
            title="Our Guides"
            subtitle="Skilled, certified, and passionate about the mountains."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDES_TEAM.map((member) => (
              <TeamCard key={member.id} member={member} variant="compact" />
            ))}
          </div>
        </div>

        {/* Our Support Team */}
        <div>
          <SectionHeading
            title="Our Support Team"
            subtitle="The people behind the scenes, making your journey seamless."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_TEAM.map((member) => (
              <TeamCard key={member.id} member={member} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
