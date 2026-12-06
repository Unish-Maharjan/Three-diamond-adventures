/**
 * Three Diamond Adventures — Button
 *
 * Suggested location: components/ui/Button.tsx
 *
 * Setup notes
 * -----------
 * 1. Fonts: the button uses Inter through the `--font-inter` CSS variable and
 *    falls back to system fonts if the variable is missing. With next/font:
 *
 *      // app/layout.tsx
 *      import { Inter } from "next/font/google";
 *      const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
 *      <html className={inter.variable}>
 *
 * 2. Colors are written as arbitrary values (#013F77, #F8FAFC, #C6A76B) so no
 *    Tailwind config changes are needed. If you later add them as theme colors
 *    (e.g. `navy`, `snow`, `gold`), find-and-replace the hex values in the
 *    VARIANTS map below.
 *
 * 3. Make sure Tailwind's `content` globs include this file's folder
 *    (v3: tailwind.config; v4 detects sources automatically).
 *
 * 4. No "use client" directive on purpose: link-style CTAs (`href`) work
 *    inside Server Components. If you pass `onClick`, the parent must be a
 *    Client Component, as usual in Next.js.
 */

import Link, { type LinkProps } from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";


export type ButtonVariant =
  | "primary" // Navy fill, gold sweep on hover. For light backgrounds.
  | "primary-inverse" // Snow fill, navy text and sweep. Inverse of primary.
  | "secondary" // Snow fill, navy border, navy sweep on hover.
  | "outline" // Quiet navy hairline, soft tint on hover. For light backgrounds.
  | "light" // Snow fill, gold sweep on hover. For dark backgrounds / hero images.
  | "outline-light" // Snow hairline, soft tint on hover. For dark backgrounds.
  | "green"; // Forest green fill for activity pages.

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the arrow icon that nudges right on hover. */
  arrow?: boolean;
  /** Shows a spinner, keeps the button width stable and blocks interaction. */
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  LinkProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonBaseProps | keyof LinkProps
  >;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

type ButtonOnlyProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  keyof ButtonBaseProps
>;
type LinkOnlyProps = Omit<ButtonAsLink, keyof ButtonBaseProps>;



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const BASE = [
  "group relative isolate inline-flex select-none items-center justify-center",
  "overflow-hidden whitespace-nowrap rounded-none border",
  "font-[family-name:var(--font-inter,Inter,system-ui,sans-serif)] font-medium tracking-[0.02em]",
  // Smooth hover lift + press, calm easing
  `transition-all duration-300 ${EASE}`,
  "active:translate-y-0 active:scale-[0.98]",
  // Keyboard focus
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  // Reduced motion: keep color changes, drop movement
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
].join(" ");


const VARIANTS: Record<ButtonVariant, { root: string; sweep: string }> = {
  primary: {
    root: [
      "border-[#013F77] bg-[#013F77] text-[#F8FAFC]",
      "hover:border hover:text-primary",
      "hover:border hover:border-primary",
    ].join(" "),
    sweep: "bg-white",
  },
  "primary-inverse": {
    root: [
      "border-[#F8FAFC] bg-[#F8FAFC] text-[#013F77]",
      "hover:border-[#013F77] hover:text-[#F8FAFC]",
      "hover:shadow-[0_10px_24px_-12px_rgba(1,63,119,0.55)]",
      "focus-visible:ring-[#F8FAFC] focus-visible:ring-offset-[#013F77]",
      "hover:border hover:border-white",
    ].join(" "),
    sweep: "bg-[#013F77]",
  },
  secondary: {
    root: [
      "border-[#013F77] bg-[#F8FAFC] text-[#013F77]",
      "hover:text-[#F8FAFC]",
      "hover:shadow-[0_10px_24px_-12px_rgba(1,63,119,0.55)]",
      "focus-visible:ring-[#013F77] focus-visible:ring-offset-[#F8FAFC]",
    ].join(" "),
    sweep: "bg-[#013F77]",
  },
  outline: {
    root: [
      "border-[#013F77]/35 bg-transparent text-[#013F77]",
      "hover:border-[#013F77]",
      "focus-visible:ring-[#013F77] focus-visible:ring-offset-[#F8FAFC]",
    ].join(" "),
    sweep: "bg-[#013F77]/[0.06]",
  },
  light: {
    root: [
      "border-[#F8FAFC] bg-[#F8FAFC] text-[#013F77]",
      "hover:border-primary",
      "hover:text-white",
    ].join(" "),
    sweep: "bg-primary",
  },
  "outline-light": {
    root: [
      "border-[#F8FAFC]/40 bg-transparent text-[#F8FAFC]",
      "hover:border-[#F8FAFC]",
      "focus-visible:ring-[#C6A76B] focus-visible:ring-offset-[#013F77]",
    ].join(" "),
    sweep: "bg-[#F8FAFC]/10",
  },
  green: {
    root: [
      "border-[#173F32] bg-[#173F32] text-[#F7F6EF]",
      "hover:border-2",
      "hover:border-[#173F32]",
      "hover:text-[#173F32]",
      "focus-visible:ring-[#173F32] focus-visible:ring-offset-[#F7F6EF]",
    ].join(" "),
    sweep: "bg-white",
  },
};

const SIZES: Record<ButtonSize, { root: string; gap: string; icon: number }> = {
  sm: { root: "h-10 px-4 text-[13px]", gap: "gap-2", icon: 14 },
  md: { root: "h-12 px-6 text-sm", gap: "gap-2.5", icon: 16 },
  lg: { root: "h-14 px-8 text-base", gap: "gap-3", icon: 18 },
};



const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

const isLink = (props: ButtonProps): props is ButtonAsLink =>
  props.href !== undefined;


export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow = false,
    loading = false,
    disabled = false,
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const v = VARIANTS[variant];
  const s = SIZES[size];
  const inert = disabled || loading;

  const classes = cx(
    BASE,
    s.root,
    v.root,
    fullWidth && "w-full",
    inert && "pointer-events-none",
    disabled && "opacity-50",
    className,
  );

  const content = (
    <>
      {/* Background sweep (decorative) */}
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-0 -z-10 origin-left scale-x-0",
          `transition-transform duration-500 ${EASE}`,
          "group-hover:scale-x-100 motion-reduce:transition-none",
          v.sweep,
        )}
      />

      {/* Label + arrow. Hidden (not removed) while loading so width stays put. */}
      <span
        className={cx("inline-flex items-center", s.gap, loading && "invisible")}
      >
        {children}
        {arrow && (
          <ArrowRight
            aria-hidden="true"
            size={s.icon}
            strokeWidth={2}
            className={cx(
              "shrink-0 transition-transform duration-300 ease-out",
              "group-hover:translate-x-1",
              "motion-reduce:transition-none motion-reduce:group-hover:translate-x-0",
            )}
          />
        )}
      </span>

      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader2
            aria-hidden="true"
            size={s.icon + 2}
            className="animate-spin motion-reduce:animate-none"
          />
          <span className="sr-only">Loading</span>
        </span>
      )}
    </>
  );

 
  if (isLink(props)) {
    const { href, ...anchorProps } = rest as LinkOnlyProps;

    // A disabled link has no destination: render an inert, announced element.
    if (inert) {
      return (
        <a
          role="link"
          aria-disabled="true"
          aria-busy={loading || undefined}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonOnlyProps;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={inert}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </button>
  );
}

export default Button;
