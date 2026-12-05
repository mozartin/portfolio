"use client";

import React, { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";

export function NavDropdown({
  label,
  href,
  items,
  variant = "default",
  onNavigate,
}) {
  const { url } = usePage();
  const path = url.split("?")[0];
  const isLight = variant === "light";
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const closeTimer = useRef(null);

  const isActive =
    (href && (path === href || path.startsWith(href + "/"))) ||
    items.some(
      (item) => path === item.href || path.startsWith(item.href + "/"),
    );

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const idle = isLight
    ? "text-white/90 hover:text-white"
    : "text-plum hover:text-purple";
  const active = isLight ? "text-white" : "text-plum";
  const rule = isLight ? "bg-lavender" : "bg-purple";

  const panelClass = isLight
    ? "border-white/10 bg-[#140c24]/95"
    : "border-plum/10 bg-white";

  const itemBase =
    "block rounded-[6px] px-3 py-2.5 font-heading text-[0.72rem] uppercase tracking-[0.14em] transition-colors";
  const itemIdle = isLight
    ? "text-white/90 hover:bg-white/10 hover:text-white"
    : "text-plum hover:bg-mist hover:text-purple";
  const itemOn = isLight
    ? "bg-white/10 text-white"
    : "bg-mist text-plum";

  const triggerClass = `
    group relative mx-1 flex w-full items-center justify-center gap-1 px-2.5 py-3 text-center
    font-heading text-[0.75rem] font-normal uppercase tracking-[0.16em]
    transition-colors duration-300 ease-out lg:w-auto
    ${isActive || open ? active : idle}
  `;

  const underline = (
    <span
      aria-hidden
      className={`
        pointer-events-none absolute -bottom-1.5 left-1/2 h-px w-[118%] -translate-x-1/2
        origin-center transition-transform duration-300 ease-out
        ${rule}
        ${isActive || open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}
      `}
    />
  );

  const chevron = (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      className={`h-2.5 w-2.5 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div
      ref={rootRef}
      className="relative first:mt-2 lg:first:mt-0"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      {href ? (
        <div className={triggerClass}>
          <Link
            href={href}
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="relative inline-block"
          >
            {label}
            {underline}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="menu"
            aria-label={`${label} menu`}
            onClick={(event) => {
              event.preventDefault();
              setOpen((prev) => !prev);
            }}
            className="inline-flex items-center justify-center rounded-[4px] p-0.5 transition-colors"
          >
            {chevron}
          </button>
        </div>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((prev) => !prev)}
          className={triggerClass}
        >
          <span className="relative inline-block">
            {label}
            {underline}
          </span>
          {chevron}
        </button>
      )}

      <div
        role="menu"
        className={`
          overflow-hidden transition-all duration-200
          lg:absolute lg:left-1/2 lg:top-full lg:z-50 lg:min-w-[12rem] lg:-translate-x-1/2
          lg:rounded-[10px] lg:border lg:p-1.5 lg:shadow-[0_16px_40px_-20px_rgba(15,10,26,0.45)]
          ${panelClass}
          ${
            open
              ? "max-h-40 opacity-100 lg:pointer-events-auto lg:visible"
              : "max-h-0 opacity-0 lg:pointer-events-none lg:invisible lg:max-h-none"
          }
        `}
      >
        <div className="flex flex-col gap-0.5 px-2 pb-2 lg:px-0 lg:pb-0">
          {items.map((item) => {
            const itemActive =
              path === item.href || path.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className={`${itemBase} ${itemActive ? itemOn : itemIdle}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
