import React from "react";
import { Link } from "@inertiajs/react";

/**
 * Solid CTAs use `button-primary` (berry rose) — warm contrast to plum/violet.
 * Keep hover/active shades in sync with tailwind.config.js.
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
  const baseStyles =
    "group/btn font-regular inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-[15px] leading-none tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-mist active:scale-[0.98]";

  const variants = {
    primary:
      "bg-mist text-plum hover:brightness-[0.97] focus-visible:ring-plum/25",
    secondary:
      "border border-white/80 bg-transparent text-white hover:bg-white/10 focus-visible:ring-white/40",
    "primary-light":
      "border border-transparent bg-button-primary text-white hover:border-button-primary-hover hover:bg-button-primary-hover active:border-button-primary-active active:bg-button-primary-active focus-visible:ring-button-primary/40",
    "secondary-light":
      "border border-button-primary bg-transparent text-button-primary hover:bg-button-primary/10 focus-visible:ring-button-primary/30",
    link: "rounded-none px-0 py-0 text-text-primary hover:underline underline-offset-4 focus-visible:ring-0",
  };

  const classes = `${baseStyles} ${variants[variant] ?? variants.primary} ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {iconRight && (
        <span className="text-base opacity-90 transition-transform duration-200 group-hover/btn:translate-x-0.5">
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
