"use client";

import React, { useRef } from "react";
import { RxChevronRight } from "react-icons/rx";
import { motion, useInView } from "framer-motion";
import { Button } from "../../Shared/Button";
import { StudioRule } from "../../Shared/StudioRule";
import { ProjectCard } from "../../showcase/components/ProjectGrid";
import { projects } from "../../showcase/projects";
import { useIsMobile } from "../../../../hooks/useIsMobile";

const featuredProjects = projects.slice(0, 3);

export function HomeWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="home-works"
      className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 15% 0%, rgba(245, 208, 58, 0.16), transparent 55%), radial-gradient(ellipse 40% 35% at 90% 80%, rgba(184, 164, 214, 0.14), transparent 55%)",
        }}
      />

      <div className="container relative z-10">
        <motion.div
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
          initial={m ? false : { opacity: 0, y: 24 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
        >
          <StudioRule className="mb-6" />
          <p className="mb-3 font-regular italic text-purple md:mb-4">
            Selected work
          </p>
          <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
            Projects in production
          </h2>
          <p className="font-regular text-plum/70 md:text-md">
            Client sites designed and built end to end — from first layout to
            live launch.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              stagger={index * 0.12}
            />
          ))}
        </div>

        <motion.div
          className="mt-10 flex justify-center md:mt-14"
          initial={m ? false : { opacity: 0, y: 16 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={
            m ? { duration: 0 } : { duration: 0.5, delay: 0.35, ease: "easeOut" }
          }
        >
          <Button
            variant="secondary-light"
            href="/showcase"
            iconRight={<RxChevronRight />}
          >
            View all projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
