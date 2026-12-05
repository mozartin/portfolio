"use client";

import React, { useRef } from "react";
import { RxChevronRight } from "react-icons/rx";
import { motion, useInView } from "framer-motion";
import { Button } from "../../Shared/Button";
import { StudioRule } from "../../Shared/StudioRule";
import TemplateCard from "../../../../templates/TemplateCard";
import { templates } from "../../../../templates/registry";
import { useIsMobile } from "../../../../hooks/useIsMobile";

/** Curated mix for home: different industries, light + dark. */
const FEATURED_SLUGS = ["eclat", "wagz", "meridian"];

const featuredTemplates = FEATURED_SLUGS.map((slug) =>
  templates.find((template) => template.slug === slug)
).filter(Boolean);

export function HomeTemplates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="home-templates"
      className="relative overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 85% 0%, rgba(184, 164, 214, 0.22), transparent 55%)",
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
            Starting points
          </p>
          <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
            Templates for your next site
          </h2>
          <p className="font-regular text-plum/70 md:text-md">
            Explore directions that already feel finished — then we adapt the
            look, content and features to your business.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {featuredTemplates.map((template, index) => (
            <TemplateCard
              key={template.slug}
              template={template}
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
            variant="primary-light"
            href="/templates"
            iconRight={<RxChevronRight />}
          >
            Browse all templates
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
