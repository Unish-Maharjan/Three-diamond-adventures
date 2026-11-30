import TeamCard, { type TeamCardVariant } from "./TeamCard";
import type { TeamMember } from "./teamData";

interface TeamGroupProps {
  title: string;
  subtitle: string;
  members: TeamMember[];
  variant?: TeamCardVariant;
  gridClassName: string;
}

export default function TeamGroup({
  title,
  subtitle,
  members,
  variant = "compact",
  gridClassName,
}: TeamGroupProps) {
  // Cards sit at different heights, like a skyline of peaks
  const skyline =
    variant === "leadership"
      ? "md:pb-8 md:[&>*:not(:nth-child(3n+2))]:translate-y-8"
      : "lg:pb-10 lg:[&>*:nth-child(even)]:translate-y-10";

  return (
    <section aria-label={title} className="team-group relative">
      <div className="relative mx-auto max-w-2xl text-center">
        {/* Giant faded word behind the heading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 select-none justify-center"
        >
          {/* <span className="team-watermark whitespace-nowrap font-oswald text-[clamp(4.5rem,16vw,11rem)] font-bold uppercase leading-none text-primary opacity-[0.05]">
            {title.replace(/^our\s+/i, "")}
          </span> */}
        </div>

        <h2 className="relative overflow-hidden pb-1 font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl">
          <span className="team-title block">{title}</span>
        </h2>

        {/* Small summit mark */}
        {/* <svg aria-hidden="true" viewBox="0 0 64 16" className="relative 
        mx-auto mt-2 h-4 w-16 text-amber-400">
          <path
            d="M2 14 L18 6 L25 10 L37 2 L48 11 L54 8 L62 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg> */}

        <p className="relative mt-3 font-sans text-sm text-slate-600 sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className={`relative mt-10 grid grid-cols-1 gap-6 ${gridClassName} ${skyline}`}>
        {members.map((member) => (
          <TeamCard key={member.id} member={member} variant={variant} />
        ))}
      </div>
    </section>
  );
}