import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { TeamMember } from "./teamData";

export type TeamCardVariant = "leadership" | "compact";

// The same mountain ridge as the hero: [left %, peak height]
const peaks = [[0, 0], [12, 9], [22, 3], [37, 19], [49, 7], [62, 15], [74, 2], [87, 12], [100, 4]];
const ridge = (toY: (height: number) => number) =>
  `polygon(${peaks.map(([x, h]) => `${x}% ${toY(h)}%`).join(", ")}, 100% 100%, 0% 100%)`;

const EDGE_RIDGE = ridge((h) => 80 - h * 4); // along the bottom of a photo
const CURTAIN_RIDGE = ridge((h) => ((19 - h) * 100) / 120); // top of the reveal curtain

function SocialLink({ href, label, icon }: { href: string; label: string; icon: IconDefinition }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex size-10 items-center justify-center border border-slate-300 text-primary transition-[color,background-color,border-color,translate] hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
    >
      <FontAwesomeIcon icon={icon} aria-hidden="true" />
    </a>
  );
}

export default function TeamCard({
  member,
  variant = "compact",
}: {
  member: TeamMember;
  variant?: TeamCardVariant;
}) {
  const isLeadership = variant === "leadership";

  return (
    <article className="team-card group flex h-full flex-col">
      {/* Photo */}
      <div className={`relative isolate overflow-hidden bg-slate-100 ${isLeadership ? "aspect-4/5" : "aspect-3/4"}`}>
        {/* Hover zoom and colour live on this wrapper, because GSAP controls the image's transform.
            With a mouse, photos are black and white until hovered. Touch screens show colour. */}
        <div className="absolute inset-0 transition-[scale,filter] duration-700 ease-out group-focus-within:scale-105 group-hover:scale-105 motion-reduce:transition-none [@media(hover:hover)]:[.group:not(:hover):not(:focus-within)_&]:grayscale">
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes={
              isLeadership
                ? "(min-width: 768px) 33vw, 100vw"
                : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            }
            className="team-parallax-image scale-110 object-cover object-top"
          />
        </div>

        {/* Mountain edge rises from the bottom on hover (always shown on touch screens) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 -bottom-px z-10 translate-y-full bg-white transition-[translate] duration-500 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0 ${
            isLeadership ? "h-24" : "h-12" // taller where the name plate overlaps it
          }`}
          style={{ clipPath: EDGE_RIDGE }}
        />

        {/* Reveal curtain, animated by TeamParallax. Hidden if animation is off. */}
        <span
          aria-hidden="true"
          className="team-curtain pointer-events-none invisible absolute inset-x-0 -top-[20%] z-20 h-[120%] bg-primary"
          style={{ clipPath: CURTAIN_RIDGE }}
        />
      </div>

      {/* Details: leadership name plate overlaps the photo */}
      <div
        className={`flex flex-1 flex-col bg-white ${
          isLeadership ? "relative z-10 -mt-10 mr-8 pt-5 pr-5" : "pt-4"
        }`}
      >
        <h3
          className={`font-oswald font-bold uppercase leading-tight text-primary ${
            isLeadership ? "text-3xl" : "text-xl"
          }`}
        >
          {member.name}
        </h3>

        {/* Short line grows on hover */}
        <span
          aria-hidden="true"
          className="my-3 h-0.5 w-8 bg-amber-400 transition-[width] duration-500 group-focus-within:w-16 group-hover:w-16 motion-reduce:transition-none"
        />

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {member.role}
        </p>

        {isLeadership && (
          <>
            {member.bio && <p className="mt-4 text-sm leading-7 text-slate-600">{member.bio}</p>}

            <div className="mt-auto flex gap-2 pt-6">
              {member.linkedin && (
                <SocialLink href={member.linkedin} label={`${member.name} on LinkedIn`} icon={faLinkedinIn} />
              )}
              {member.email && (
                <SocialLink
                  href={member.email.startsWith("mailto:") ? member.email : `mailto:${member.email}`}
                  label={`Email ${member.name}`}
                  icon={faEnvelope}
                />
              )}
            </div>
          </>
        )}
      </div>
    </article>
  );
}