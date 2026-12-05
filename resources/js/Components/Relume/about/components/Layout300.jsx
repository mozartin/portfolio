"use client";

import { Button } from "../../Shared/Button";
import { StudioRule } from "../../Shared/StudioRule";
import React, { useRef } from "react";
import { RxChevronRight } from "react-icons/rx";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import {
  cardEnter,
  cardHover,
  cardTransition,
} from "../../Shared/cardMotion";

const steps = [
  {
    title: "Brief & structure",
    text: "I start with the goal, audience and content. Then I map pages, flows and priorities so the build stays focused.",
  },
  {
    title: "Design into UI",
    text: "I turn Figma into responsive layouts and reusable components — clear hierarchy, mobile-first, ready for real content.",
  },
  {
    title: "Full-stack build",
    text: "Laravel, React or Vue, Tailwind, APIs and Filament admin panels. Multilingual sites clients can update without touching code.",
  },
  {
    title: "Launch & host",
    text: "I test, deploy and configure production — Docker, Coolify, DNS — then stay available for tweaks after go-live.",
  },
];

function StepCard({ step, index, stagger }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.25,
    margin: "0px 0px -6% 0px",
  });

  return (
    <motion.article
      ref={ref}
      initial={cardEnter.initial}
      animate={inView ? cardEnter.visible : cardEnter.hidden}
      whileHover={inView ? cardHover : undefined}
      transition={cardTransition(inView ? stagger : 0)}
      className="group flex h-full flex-col rounded-[14px] border border-plum/10 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)] will-change-transform md:p-7 hover:shadow-[0_22px_50px_-22px_rgba(15,10,26,0.42)]"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="font-heading text-sm font-bold tracking-[0.2em] text-purple/65">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="h-px flex-1 bg-gradient-to-r from-lavender/80 to-transparent"
          aria-hidden
        />
      </div>
      <h3 className="mb-3 font-heading text-xl font-bold md:text-2xl">
        {step.title}
      </h3>
      <p className="font-regular text-sm leading-relaxed text-plum/70 md:text-[0.95rem]">
        {step.text}
      </p>
    </motion.article>
  );
}

export function Layout300() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="skills"
      className="relative overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 0%, rgba(184, 164, 214, 0.28), transparent 55%)",
        }}
      />

      <div className="container relative z-10">
        <motion.div
          className="mx-auto mb-10 w-full max-w-2xl md:mb-14 lg:mb-16"
          initial={m ? false : { opacity: 0, y: 40 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={m ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
        >
          <StudioRule className="mb-6" />
          <h2 className="mb-4 text-center font-heading text-5xl font-bold md:mb-5 md:text-7xl lg:text-8xl">
            How I work
          </h2>
          <p className="text-center font-regular text-plum/70 md:text-md">
            From brief to production — design, code, admin tools and hosting
            for sites that stay easy to run.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              step={step}
              index={index}
              stagger={index * 0.1}
            />
          ))}
        </div>

        <motion.div
          className="mt-12 flex w-full flex-wrap items-center justify-center gap-4 md:mt-16"
          initial={m ? false : { opacity: 0, y: 20 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={
            m ? { duration: 0 } : { duration: 0.5, delay: 0.35, ease: "easeOut" }
          }
        >
          <Button variant="primary-light" href="/showcase">
            View Projects
          </Button>
          <Button
            variant="secondary-light"
            iconRight={<RxChevronRight />}
            href="/contact"
          >
            Let&apos;s Work Together
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
