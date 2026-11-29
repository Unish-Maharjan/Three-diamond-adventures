import { type ElementType, type ReactNode } from "react";

export interface SectionHeadingProps {
  /** Main heading text */
  title: ReactNode;
  /** Optional subtitle or descriptive text */
  subtitle?: ReactNode;
  /** Text alignment */
  align?: "center" | "left" | "right";
  /** HTML heading level tag to render */
  as?: "h1" | "h2" | "h3" | "h4";
  /** Optional ID for aria-labelledby attributes */
  id?: string;
  /** Optional container class name */
  className?: string;
  /** Optional title class name */
  titleClassName?: string;
  /** Optional subtitle class name */
  subtitleClassName?: string;
}

const alignStyles = {
  center: {
    container: "text-center",
    subtitle: "mx-auto",
  },
  left: {
    container: "text-left",
    subtitle: "mr-auto",
  },
  right: {
    container: "text-right",
    subtitle: "ml-auto",
  },
};

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  as: Component = "h2",
  id,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
}: SectionHeadingProps) {
  const alignment = alignStyles[align] || alignStyles.center;

  return (
    <div className={`mb-10 sm:mb-14 ${alignment.container} ${className}`.trim()}>
      <Component
        id={id}
        className={`font-oswald text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-primary ${titleClassName}`.trim()}
      >
        {title}
      </Component>

      {subtitle && (
        <p
          className={`mt-2 sm:mt-3 text-sm sm:text-base text-slate-600
             font-sans max-w-xl ${alignment.subtitle} ${subtitleClassName}`.trim()}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
