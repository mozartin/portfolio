import React from "react";
import { Link } from "@inertiajs/react";

/**
 * Solid CTAs use `button-primary` (yellow) with plum text.
 * Shared motion: soft float, even hover lift, arrow nudge.
 */
export function Button({
  children,
  variant = "primary",
  className = "",
  iconRight,
  href,
  style,
  ...props
}) {
  const isLink = variant === "link";
  const floatsIdle =
    variant === "primary-light" ||
    variant === "outline-purple" ||
    variant === "primary";

  const baseStyles = isLink
    ? "group/btn font-regular inline-flex items-center justify-center gap-2 rounded-none px-0 py-0 text-text-primary underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-none focus-visible:ring-0"
    : [
        "group/btn relative isolate font-regular inline-flex items-center justify-center gap-2",
        "rounded-[10px] px-5 py-2.5 text-[15px] leading-none tracking-[0.01em]",
        "transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-mist",
        "active:scale-[0.98]",
        floatsIdle ? "motion-safe:animate-btn-soft-float" : "",
        "motion-safe:hover:animate-none motion-safe:hover:-translate-y-1",
        "motion-safe:hover:shadow-[0_10px_28px_-16px_rgba(55,44,67,0.45)]",
      ]
        .filter(Boolean)
        .join(" ");

  const variants = {
    primary:
      "bg-mist text-plum hover:brightness-[0.97] focus-visible:ring-plum/25",
    secondary:
      "border border-white/80 bg-transparent text-white hover:bg-white/10 focus-visible:ring-white/40",
    "primary-light":
      "border border-transparent bg-button-primary text-purple hover:border-button-primary-hover hover:bg-button-primary-hover active:border-button-primary-active active:bg-button-primary-active focus-visible:ring-button-primary/40",
    "secondary-light":
      "border border-button-primary bg-transparent text-purple hover:bg-button-primary/15 focus-visible:ring-button-primary/30",
    "outline-purple":
      "border border-purple bg-transparent text-purple hover:bg-purple/10 focus-visible:ring-purple/30",
    link: "",
  };

  const classes = `${baseStyles} ${variants[variant] ?? variants.primary} ${className}`;

  const content = (
    <>
      <span className="relative z-[1] inline-flex items-center gap-2">
        {children}
      </span>
      {iconRight && (
        <span className="relative z-[1] inline-flex text-base opacity-90 transition-transform duration-300 ease-out motion-safe:group-hover/btn:animate-btn-arrow-nudge">
          {iconRight}
        </span>
      )}
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || props.target === "_blank";

    if (isExternal) {
      return (
        <a href={href} className={classes} style={style} {...props}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} style={style} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} style={style} {...props}>
      {content}
    </button>
  );
}
