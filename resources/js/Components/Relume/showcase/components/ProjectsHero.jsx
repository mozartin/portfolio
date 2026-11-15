"use client";

import React from "react";
import { motion } from "framer-motion";
import { StudioRule } from "../../Shared/StudioRule";
import { useIsMobile } from "../../../../hooks/useIsMobile";

export function ProjectsHero() {
  const m = useIsMobile();

  return (
    <section
      id="showcase-hero"
      className="relative overflow-hidden bg-mist px-[5%] pb-2 pt-10 text-plum md:pb-4 md:pt-14 lg:pt-16"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 50% 35% at 50% 0%, rgba(184, 164, 214, 0.22), transparent 55%)",
        }}
      />
      <div className="container relative z-10 max-w-3xl">
        <motion.div
          initial={m ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            m
              ? { duration: 0 }
              : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <StudioRule align="left" className="mb-4" />
          <p className="mb-2 font-regular italic text-purple md:mb-3">
            Selected work
          </p>
          <h1 className="mb-3 font-heading text-5xl font-bold md:mb-4 md:text-7xl lg:text-8xl">
            Projects
          </h1>
          <p className="max-w-xl font-regular text-plum/70 md:text-md">
            A few sites I&apos;ve designed and built, from client landing pages
            to full-stack web apps.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
