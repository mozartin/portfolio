"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { CosmicMark } from "../../Shared/CosmicMark";
import {
  BiGlobe,
  BiCalendarCheck,
  BiMessageRoundedDetail,
  BiMoney,
  BiEdit,
  BiStar,
} from "react-icons/bi";

const techStack = [
  {
    category: "Frontend",
    items: [
      { name: "Blade + Tailwind CSS v4", detail: "Custom forest & gold design system" },
      { name: "Vite", detail: "Asset bundling" },
      { name: "Vanilla JS", detail: "Film hero, chat UI, menus" },
    ],
  },
  {
    category: "Backend & CMS",
    items: [
      { name: "Laravel", detail: "PHP application framework" },
      { name: "Filament", detail: "Admin for content, prices, FAQs" },
      { name: "Custom i18n", detail: "EN · NL · UK · RU JSON translations" },
    ],
  },
  {
    category: "AI & Integrations",
    items: [
      { name: "OpenAI", detail: "Studio-grounded Ask chat" },
      { name: "Altegio", detail: "Embedded online booking" },
      { name: "Google Places", detail: "Live rating & review sync" },
    ],
  },
];

const features = [
  {
    icon: <BiMessageRoundedDetail className="h-5 w-5" />,
    title: "Ask the studio",
    description:
      "OpenAI chat grounded in treatments, prices, and studio knowledge — with WhatsApp close by for booking.",
  },
  {
    icon: <BiGlobe className="h-5 w-5" />,
    title: "Four languages",
    description:
      "Full public site in English, Dutch, Ukrainian, and Russian with locale URLs and hreflang alternates.",
  },
  {
    icon: <BiCalendarCheck className="h-5 w-5" />,
    title: "Online booking",
    description:
      "Altegio embed for appointments, plus WhatsApp CTAs so visitors can book the way they prefer.",
  },
  {
    icon: <BiMoney className="h-5 w-5" />,
    title: "Transparent pricing",
    description:
      "Profitable sets and a full area price list managed in Filament — clear euros, no guesswork.",
  },
  {
    icon: <BiStar className="h-5 w-5" />,
    title: "Social proof",
    description:
      "Google rating and curated reviews interleaved with studio voices across treatment pages.",
  },
  {
    icon: <BiEdit className="h-5 w-5" />,
    title: "Editable in Filament",
    description:
      "Studio can update copy, treatments, prices, FAQs, gallery, and chat logs without touching code.",
  },
];

export function BeautyMangoTechAndFeatures({
  canAnimate = true,
  onAnimationComplete,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const m = useIsMobile();
  const shouldAnimate = m || (canAnimate && isInView);

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="showcase-details"
      className="overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div className="container">
        <motion.div
          initial={m ? false : { opacity: 0, y: 40 }}
          animate={
            shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
          }
          transition={m ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
          onAnimationComplete={() => {
            if (shouldAnimate && onAnimationComplete) {
              onAnimationComplete();
            }
          }}
        >
          <div className="mx-auto mb-10 max-w-lg text-center md:mb-14">
            <CosmicMark className="mx-auto mb-4 h-16 w-16 text-purple opacity-60" />
            <p className="mb-3 font-regular italic text-purple md:mb-4">
              Under the hood
            </p>
            <h2 className="mb-5 font-heading text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Tech stack
            </h2>
          </div>
        </motion.div>

        <motion.div
          className="mb-20 grid grid-cols-1 gap-6 md:mb-28 md:grid-cols-3 lg:gap-8"
          variants={staggerContainer}
          initial={m ? false : "hidden"}
          animate={shouldAnimate ? "visible" : "hidden"}
        >
          {techStack.map((group) => (
            <motion.div
              key={group.category}
              variants={m ? {} : fadeUp}
              className="rounded-[8px] bg-white p-8 shadow-sm"
            >
              <h3 className="mb-5 font-heading text-lg font-bold text-purple">
                {group.category}
              </h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-purple" />
                    <div>
                      <p className="font-regular font-semibold text-plum">
                        {item.name}
                      </p>
                      <p className="font-regular text-sm text-plum/60">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={m ? false : { opacity: 0, y: 40 }}
          animate={
            shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
          }
          transition={
            m ? { duration: 0 } : { duration: 0.7, delay: 0.2, ease: "easeOut" }
          }
        >
          <div className="mx-auto mb-10 max-w-lg text-center md:mb-14">
            <CosmicMark className="mx-auto mb-4 h-16 w-16 text-purple opacity-60" />
            <p className="mb-3 font-regular italic text-purple md:mb-4">
              What&apos;s inside
            </p>
            <h2 className="mb-5 font-heading text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Key features
            </h2>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          variants={staggerContainer}
          initial={m ? false : "hidden"}
          animate={shouldAnimate ? "visible" : "hidden"}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={m ? {} : fadeUp}
              className="rounded-[8px] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple/10 text-purple">
                {feature.icon}
              </div>
              <h3 className="mb-2 font-heading text-lg font-bold">
                {feature.title}
              </h3>
              <p className="font-regular text-sm leading-relaxed text-plum/70">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
