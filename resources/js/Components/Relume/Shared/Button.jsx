import React from "react";
import { Link } from "@inertiajs/react";

/**
 * Solid CTAs use the brand teal accent so actions pop against purple UI.
 * Outline CTAs keep the same family for a matched pair.
 */
const CTA_FILL = "#2E9B8A";
const CTA_FILL_HOVER = "#268578";
const CTA_FILL_ACTIVE = "#1F7A6C";
const CTA_INK = "#0B2E2A";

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
    "font-regular inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-[15px] leading-none tracking-[0.01em] transition-[background-color,border-color,color,transform,filter] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-mist active:scale-[0.98]";

  const variants = {
    primary:
      "bg-mist text-plum hover:brightness-[0.97] focus-visible:ring-plum/25",
    secondary:
      "border border-white/80 bg-transparent text-white hover:bg-white/10 focus-visible:ring-white/40",
    "primary-light":
      "border border-transparent text-white focus-visible:ring-[#2E9B8A]/35",
    "secondary-light":
      "border bg-transparent focus-visible:ring-[#2E9B8A]/30",
    link: "rounded-none px-0 py-0 text-text-primary hover:underline underline-offset-4 focus-visible:ring-0",
  };

  const variantStyle =
    variant === "primary-light"
      ? {
          backgroundColor: CTA_FILL,
          borderColor: CTA_FILL,
          color: "#fff",
        }
      : variant === "secondary-light"
        ? {
            backgroundColor: "transparent",
            borderColor: CTA_FILL,
            color: CTA_FILL,
          }
        : undefined;

  const classes = `${baseStyles} ${variants[variant] ?? variants.primary} ${className}`;
  const mergedStyle = { ...variantStyle, ...style };

  const hoverHandlers =
    variant === "primary-light"
      ? {
          onMouseEnter: (e) => {
            e.currentTarget.style.backgroundColor = CTA_FILL_HOVER;
            e.currentTarget.style.borderColor = CTA_FILL_HOVER;
            props.onMouseEnter?.(e);
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.backgroundColor = CTA_FILL;
            e.currentTarget.style.borderColor = CTA_FILL;
            props.onMouseLeave?.(e);
          },
          onMouseDown: (e) => {
            e.currentTarget.style.backgroundColor = CTA_FILL_ACTIVE;
            e.currentTarget.style.borderColor = CTA_FILL_ACTIVE;
            props.onMouseDown?.(e);
          },
          onMouseUp: (e) => {
            e.currentTarget.style.backgroundColor = CTA_FILL_HOVER;
            e.currentTarget.style.borderColor = CTA_FILL_HOVER;
            props.onMouseUp?.(e);
          },
        }
      : {};

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {iconRight && <span className="text-base opacity-90">{iconRight}</span>}
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || props.target === "_blank";

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          style={mergedStyle}
          {...props}
          {...hoverHandlers}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        style={mergedStyle}
        {...props}
        {...hoverHandlers}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      style={mergedStyle}
      {...props}
      {...hoverHandlers}
    >
      {content}
    </button>
  );
}
