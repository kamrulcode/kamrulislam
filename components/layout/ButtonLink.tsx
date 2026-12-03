import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-bold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-sm sm:text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "overflow-hidden bg-[linear-gradient(120deg,#ff0055_0%,#ff3d7f_55%,#ff7aa5_100%)] text-white shadow-[0_18px_45px_-18px_rgba(255,0,85,0.9)] hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-18px_rgba(255,0,85,1)]",
  secondary:
    "border border-white/15 bg-white/[0.045] text-neutral-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/[0.08] hover:text-white",
  ghost: "text-neutral-300 hover:text-accent",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [base, sizes[size], variants[variant], className]
    .filter(Boolean)
    .join(" ");
}

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  download,
  target,
  rel,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
        />
      )}
      <span className="relative inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </>
  );

  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  const isFile = /\.(pdf|zip|png|jpe?g|webp|svg)$/i.test(href);

  if (isExternal || isFile) {
    return (
      <a
        className={buttonClasses({ variant, size, className })}
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      className={buttonClasses({ variant, size, className })}
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
    >
      {content}
    </Link>
  );
}
