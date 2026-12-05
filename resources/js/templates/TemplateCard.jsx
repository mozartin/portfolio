"use client";

import { Link } from "@inertiajs/react";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import TemplatePreviewFrame from "./TemplatePreviewFrame";
import {
  bodyTransition,
  cardEnter,
  cardHover,
  cardTransition,
  mediaTransition,
} from "../Components/Relume/Shared/cardMotion";

export default function TemplateCard({ template, stagger = 0 }) {
  const ref = useRef(null);
  const [touring, setTouring] = useState(false);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -8% 0px",
  });

  return (
    <motion.article
      ref={ref}
      initial={cardEnter.initial}
      animate={inView ? cardEnter.visible : cardEnter.hidden}
      whileHover={inView ? cardHover : undefined}
      transition={cardTransition(inView ? stagger : 0)}
      className="group relative flex flex-col overflow-hidden rounded-[14px] border border-plum/10 bg-white shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)] will-change-transform hover:shadow-[0_22px_50px_-22px_rgba(15,10,26,0.42)]"
      onMouseEnter={() => setTouring(true)}
      onMouseLeave={() => setTouring(false)}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: 0.6,
          delay: inView ? stagger + 0.08 : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex items-center gap-2 border-b border-plum/10 bg-mist/60 px-3 py-1.5"
      >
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
      </motion.div>

      <motion.div
        className="overflow-hidden"
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={
          inView ? { scale: 1, opacity: 1 } : { scale: 1.08, opacity: 0.7 }
        }
        transition={mediaTransition(inView ? stagger : 0)}
      >
        <TemplatePreviewFrame
          template={template}
          touring={touring}
          className="relative aspect-[16/9] overflow-hidden bg-plum/5"
        />
      </motion.div>

      <motion.div
        className="flex flex-1 flex-col px-4 pb-4 pt-3 md:px-5 md:pb-5 md:pt-3.5"
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={bodyTransition(inView ? stagger : 0)}
      >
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
      </motion.div>

      <Link
        href={`/templates/${template.slug}`}
        className="absolute inset-0 z-10 rounded-[14px]"
        aria-label={`Open the ${template.name} template`}
      />
    </motion.article>
  );
}
