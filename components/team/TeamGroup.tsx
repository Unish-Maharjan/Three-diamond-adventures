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
  return (
    <section aria-label={title}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 font-sans text-sm text-slate-600 sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className={`mt-10 grid grid-cols-1 gap-6 ${gridClassName}`}>
        {members.map((member) => (
          <TeamCard key={member.id} member={member} variant={variant} />
        ))}
      </div>
    </section>
  );
}
