"use client";

import { Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import TemplatePreviewFrame from "../../../../templates/TemplatePreviewFrame";
import { cardEnter, cardTransition } from "../../Shared/cardMotion";

function Face({ template, touring }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[14px] border border-plum/10 bg-white shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)]">
      <div className="flex items-center gap-2 border-b border-plum/10 bg-mist/60 px-3 py-1.5">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
        </div>
        <div className="mx-1.5 flex-1">
          <div className="rounded-[4px] border border-plum/10 bg-white px-2 py-0.5 text-center font-regular text-[10px] text-plum/50">
            /templates/{template.slug}
          </div>
        </div>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden bg-plum/5">
        <TemplatePreviewFrame
          template={template}
          touring={touring}
          className="relative h-full w-full overflow-hidden bg-plum/5"
        />
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-3 md:px-5 md:pb-5 md:pt-3.5">
        <p className="mb-1 font-regular text-[11px] italic text-purple md:text-xs">
          Site template
        </p>
        <h2 className="mb-1.5 font-heading text-lg font-bold text-plum md:text-xl">
          {template.name}
        </h2>
        <p className="mb-3 line-clamp-3 flex-1 font-regular text-[13px] leading-snug text-plum/70">
          {template.blurb}
        </p>
        <span className="font-regular text-xs font-semibold text-purple md:text-sm">
          Open preview →
        </span>
      </div>
    </div>
  );
}

/**
 * 3D flip card: front/back each show a template. Parent triggers flips one at a time.
 */
export function HomeTemplateFlipCard({
  front,
  back,
  flipped,
  stagger = 0,
  reduceMotion = false,
}) {
  const ref = useRef(null);
  const [touring, setTouring] = useState(false);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -8% 0px",
  });

  const visible = flipped ? back : front;

  return (
    <motion.div
      ref={ref}
      initial={cardEnter.initial}
      animate={inView ? cardEnter.visible : cardEnter.hidden}
      transition={cardTransition(inView ? stagger : 0)}
      className="[perspective:1200px]"
      onMouseEnter={() => setTouring(true)}
      onMouseLeave={() => setTouring(false)}
    >
      <div
        className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
        style={{
          transform: reduceMotion
            ? "none"
            : flipped
              ? "rotateY(180deg)"
              : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="relative [backface-visibility:hidden]"
          style={{
            opacity: reduceMotion && flipped ? 0 : 1,
            pointerEvents: flipped ? "none" : "auto",
          }}
        >
          <Face template={front} touring={touring && !flipped} />
          <Link
            href={`/templates/${front.slug}`}
            className="absolute inset-0 z-10 rounded-[14px]"
            aria-label={`Open the ${front.name} template`}
            tabIndex={flipped ? -1 : 0}
          />
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{
            opacity: reduceMotion ? (flipped ? 1 : 0) : 1,
            pointerEvents: flipped ? "auto" : "none",
          }}
        >
          <Face template={back} touring={touring && flipped} />
          <Link
            href={`/templates/${back.slug}`}
            className="absolute inset-0 z-10 rounded-[14px]"
            aria-label={`Open the ${back.name} template`}
            tabIndex={flipped ? 0 : -1}
          />
        </div>
      </div>

      <span className="sr-only">{visible.name} template</span>
    </motion.div>
  );
}
