"use client";

import React from "react";

/** Hover / focus “i” tip for short module blurbs. */
export function ModuleInfoTip({ text, className = "" }) {
  if (!text) return null;

  return (
    <span className={`group/tip relative inline-flex align-middle ${className}`}>
      <button
        type="button"
        className="peer ml-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-plum/25 font-regular text-[10px] leading-none text-plum/45 transition-colors hover:border-purple hover:text-purple focus:outline-none focus-visible:border-purple focus-visible:text-purple"
        aria-label="More info"
      >
        i
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+0.4rem)] left-1/2 z-30 w-56 -translate-x-1/2 rounded-[6px] border border-plum/10 bg-white px-3 py-2 text-left font-regular text-xs leading-relaxed text-plum/70 opacity-0 shadow-[0_10px_28px_-10px_rgba(15,10,26,0.3)] transition-opacity duration-150 group-hover/tip:opacity-100 peer-focus-visible:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
