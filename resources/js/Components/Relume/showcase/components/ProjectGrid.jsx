"use client";

import React, { useRef } from "react";
import { Link } from "@inertiajs/react";
import { motion, useInView } from "framer-motion";
import { projects } from "../projects";
import {
  bodyTransition,
  cardEnter,
  cardHover,
  cardTransition,
  mediaTransition,
} from "../../Shared/cardMotion";

export function ProjectCard({ project, stagger = 0 }) {
  const ref = useRef(null);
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
      className="group flex flex-col overflow-hidden rounded-[14px] border border-plum/10 bg-white shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)] will-change-transform hover:shadow-[0_22px_50px_-22px_rgba(15,10,26,0.42)]"
    >
      <Link href={project.href} className="block overflow-hidden">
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
              {project.liveLabel}
            </div>
          </div>
        </motion.div>
        <div className="relative aspect-[16/9] overflow-hidden bg-plum/5">
          <motion.img
            src={project.cover}
            alt={project.coverAlt}
            initial={{ scale: 1.12, y: 12 }}
            animate={
              inView ? { scale: 1, y: 0 } : { scale: 1.12, y: 12 }
            }
            transition={mediaTransition(inView ? stagger : 0)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      <motion.div
        className="flex flex-1 flex-col px-4 pb-4 pt-3 md:px-5 md:pb-5 md:pt-3.5"
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={bodyTransition(inView ? stagger : 0)}
      >
        <p className="mb-1 font-regular text-[11px] italic text-purple md:text-xs">
          {project.eyebrow}
        </p>
        <h2 className="mb-1.5 font-heading text-lg font-bold md:text-xl">
          <Link
            href={project.href}
            className="transition-colors hover:text-purple"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mb-3 line-clamp-3 flex-1 font-regular text-[13px] leading-snug text-plum/70">
          {project.summary}
        </p>
        <div className="mb-3 flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[5px] bg-lavender/25 px-2 py-0.5 font-regular text-[10px] text-plum/75"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={project.href}
            className="font-regular text-xs font-semibold text-purple underline-offset-4 transition-opacity hover:underline md:text-sm"
          >
            Case study
          </Link>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-regular text-xs text-plum/55 underline-offset-4 transition-colors hover:text-plum hover:underline md:text-sm"
          >
            Live site ↗
          </a>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function ProjectGrid() {
  return (
    <section
      id="showcase-projects"
      className="relative overflow-hidden bg-mist px-[5%] pb-16 pt-10 text-plum md:pb-24 md:pt-12 lg:pb-28"
    >
      <div className="container relative z-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              stagger={(index % 2) * 0.16 + Math.floor(index / 2) * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
