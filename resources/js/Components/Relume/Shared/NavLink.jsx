import React from "react";
import { Link, usePage } from "@inertiajs/react";

export function NavLink({
  href,
  children,
  className = "",
  onClick,
  variant = "default",
}) {
  const { url } = usePage();
  const isActive =
    href === "/"
      ? url === "/"
      : url === href || url.startsWith(href + "/");
  const isLight = variant === "light";

  const idle = isLight
    ? "text-white/90 hover:text-white"
    : "text-plum hover:text-purple";
  const active = isLight ? "text-white" : "text-plum";
  const rule = isLight ? "bg-lavender" : "bg-purple";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        group relative mx-1 block px-2.5 py-3 text-center
        font-heading text-[0.75rem] font-normal uppercase tracking-[0.16em]
        transition-colors duration-300 ease-out
        first:mt-2 lg:first:mt-0
        ${isActive ? active : idle}
        ${className}
      `}
    >
      <span className="relative inline-block">
        {children}
        <span
          aria-hidden
          className={`
            pointer-events-none absolute -bottom-1.5 left-1/2 h-px w-[118%] -translate-x-1/2
            origin-center transition-transform duration-300 ease-out
            ${rule}
            ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}
          `}
        />
      </span>
    </Link>
  );
}
