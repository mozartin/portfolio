"use client";

import { Button } from "../../Shared/Button";
import { StudioRule } from "../../Shared/StudioRule";
import { CropMark } from "../../Shared/StudioFrame";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { cardTransition } from "../../Shared/cardMotion";

const columns = [
  {
    kicker: "Process",
    title: "End-to-end",
    accent: "development",
    text: "Concept → design → code → deploy. One owner from first brief to live launch.",
    offset: "md:mt-0",
  },
  {
    kicker: "Tools",
    title: "Modern",
    accent: "stack",
    text: "React, Laravel, Tailwind, Inertia, Docker — tools chosen for performance, UX and a clean developer experience.",
    offset: "md:-mt-6 lg:-mt-8",
  },
  {
    kicker: "Craft",
    title: "Clean",
    accent: "architecture",
    text: "Readable code. Thoughtful UX. Systems clients can maintain as the business grows.",
    offset: "md:mt-4",
  },
];

function BringCard({ col, stagger }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -6% 0px",
  });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      whileHover={inView ? { y: -6 } : undefined}
      transition={cardTransition(inView ? stagger : 0)}
      className={`group relative flex h-full flex-col rounded-[14px] border border-plum/10 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)] md:p-8 hover:shadow-[0_22px_50px_-22px_rgba(15,10,26,0.42)] ${col.offset}`}
    >
      <p className="mb-4 font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-purple/70">
        {col.kicker}
      </p>

      <h3 className="mb-3 font-heading text-xl font-bold leading-[1.15] md:text-2xl">
        {col.title}
        <br />
        <span className="text-purple">{col.accent}</span>
      </h3>

      <StudioRule align="left" className="mb-4 shrink-0" />

      <p className="mt-auto font-regular text-sm leading-relaxed text-plum/75 md:text-[0.95rem]">
        {col.text}
      </p>
    </motion.article>
  );
}

export function Layout267({ canAnimate = true, onAnimationComplete }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const m = useIsMobile();
  const shouldAnimate = m || (canAnimate && isInView);

  return (
    <section
      ref={ref}
      id="approach"
      className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <CropMark
        tone="plum"
        className="left-[4%] top-[12%] hidden opacity-40 md:block"
      />
      <CropMark
        tone="plum"
        className="right-[4%] top-[12%] hidden rotate-90 opacity-40 md:block"
      />

      <motion.div
        className="container relative z-10"
        initial={m ? false : { y: 40 }}
        animate={shouldAnimate ? { y: 0 } : { y: 40 }}
        transition={m ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
        onAnimationComplete={() => {
          if (shouldAnimate && onAnimationComplete) {
            onAnimationComplete();
          }
        }}
      >
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <StudioRule className="mb-6" />
          <p className="mb-3 font-regular italic text-purple md:mb-4">
            What I bring
          </p>
          <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            Three things that
            <br />
            <span className="text-purple">shape every build</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-5 md:grid-cols-3 md:gap-6 lg:gap-7">
          {columns.map((col, index) => (
            <BringCard key={col.title} col={col} stagger={index * 0.12} />
          ))}
        </div>

        <motion.div
          className="mt-14 flex flex-wrap justify-center gap-4 md:mt-18"
          initial={m ? false : { opacity: 0, y: 20 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={
            m ? { duration: 0 } : { duration: 0.5, delay: 0.35, ease: "easeOut" }
          }
        >
          <Button variant="primary-light" href="/showcase">
            View Projects
          </Button>
          <Button variant="secondary-light" href="/contact">
            Let&apos;s Work Together
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
