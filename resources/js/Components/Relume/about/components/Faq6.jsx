"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@relume_io/relume-ui";
import { Button } from "../../Shared/Button";
import React, { useRef } from "react";
import { RxPlus } from "react-icons/rx";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";

const faqItems = [
  {
    question: "How long does a project take?",
    answer:
      "Small projects usually take 2–4 weeks, larger web apps 4–10 weeks, depending on scope. I always discuss timeline early so expectations are clear.",
  },
  {
    question: "What kind of projects do you take on?",
    answer:
      "I work on responsive websites, small web applications, and portfolio or business sites. Most of my recent work uses React, Laravel, and modern CSS.",
  },
  {
    question: "What's included in a project?",
    answer:
      "Planning, design support, development, testing, and deployment. I also help with hosting setup and basic documentation after launch.",
  },
  {
    question: "Can you redesign an existing site?",
    answer:
      "Yes. I can improve layout, performance, or migrate a site to a more modern stack. We start with a small audit to understand what should change."
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes - small updates, bug fixes, and improvements after launch. We can agree on simple hourly support when needed.",
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export function Faq6() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="faq"
      className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="container relative z-10 grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[.75fr,1fr] lg:gap-x-20">
        <div>
          <motion.div
            className="mb-6 h-px w-16 origin-left bg-gradient-to-r from-transparent via-lavender to-transparent"
            initial={m ? false : { scaleX: 0 }}
            animate={shouldAnimate ? { scaleX: 1 } : { scaleX: 0 }}
            transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
          />
          <motion.h2
            className="rb-5 mb-5 text-5xl font-bold font-heading md:mb-6 md:text-7xl lg:text-8xl"
            initial={m ? false : { opacity: 0, y: 30 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={m ? { duration: 0 } : { duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            Questions
          </motion.h2>
          <motion.p
            className="md:text-md font-regular"
            initial={m ? false : { opacity: 0, y: 20 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={m ? { duration: 0 } : { duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Common questions about working with me, timelines, and what to expect
          </motion.p>
          <motion.div
            className="mt-6 md:mt-8"
            initial={m ? false : { opacity: 0, y: 15 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={m ? { duration: 0 } : { duration: 0.5, delay: 0.3, ease: "easeOut" }}
          >
            <Button variant="primary-light" href="/contact">Contact</Button>
          </motion.div>
        </div>
        <motion.div
          variants={staggerContainer}
          initial={m ? false : "hidden"}
          animate={shouldAnimate ? "visible" : "hidden"}
        >
          <Accordion
            type="multiple"
            className="grid items-start justify-stretch gap-4 font-regular"
          >
            {faqItems.map((item, index) => (
              <motion.div key={index} variants={m ? {} : fadeUp}>
                <AccordionItem
                  value={`item-${index}`}
                  className="rounded-[8px] border border-plum/8 bg-white/80 px-5 backdrop-blur-sm transition-colors duration-200 hover:border-lavender/50 md:px-6"
                >
                  <AccordionTrigger
                    icon={
                      <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
                    }
                    className="md:py-5 md:text-md font-regular [&[data-state=open]>svg]:rotate-45"
                  >
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="md:pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
