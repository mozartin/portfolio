"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { CosmicMark } from "../../Shared/CosmicMark";
import {
  BiStore,
  BiFilterAlt,
  BiMoon,
  BiHeart,
  BiEdit,
  BiLinkExternal,
} from "react-icons/bi";

const techStack = [
  {
    category: "Frontend",
    items: [
      { name: "Blade + Tailwind CSS v4", detail: "Figma-aligned wood & botanical UI" },
      { name: "Vite", detail: "Asset bundling" },
      { name: "Vanilla JS", detail: "Wishlist, infinite scroll, gallery" },
    ],
  },
  {
    category: "Backend & CMS",
    items: [
      { name: "Laravel", detail: "PHP application framework" },
      { name: "Filament", detail: "Catalog, pages, contact, analytics" },
      { name: "SQLite", detail: "Simple durable store for Coolify" },
    ],
  },
  {
    category: "Commerce & Ops",
    items: [
      { name: "Etsy checkout links", detail: "Tracked outbound Buy on Etsy" },
      { name: "Docker + Coolify", detail: "Production deploy on Hetzner" },
      { name: "First-party analytics", detail: "Views, clicks, GeoIP in admin" },
    ],
  },
];

const features = [
  {
    icon: <BiStore className="h-5 w-5" />,
    title: "Artisan catalog",
    description:
      "Shop for jewelry, objects, and gifts with product galleries, stock, materials metadata, and related pieces.",
  },
  {
    icon: <BiFilterAlt className="h-5 w-5" />,
    title: "Faceted filters",
    description:
      "Category, material, theme, price range, and more — shareable query URLs with counts that respect active filters.",
  },
  {
    icon: <BiMoon className="h-5 w-5" />,
    title: "Light & dark themes",
    description:
      "Class-based dark mode with design tokens so the botanical brand feels right morning or night.",
  },
  {
    icon: <BiHeart className="h-5 w-5" />,
    title: "Wishlist & bag",
    description:
      "Session favourites and cart without a heavy SPA — AJAX toggles and a clear path to purchase.",
  },
  {
    icon: <BiLinkExternal className="h-5 w-5" />,
    title: "Etsy-aware checkout",
    description:
      "Buy on Etsy when a listing is linked, with click tracking so the maker sees what converts.",
  },
  {
    icon: <BiEdit className="h-5 w-5" />,
    title: "Editable in Filament",
    description:
      "Hero slides, story, policies, catalog, and contact inbox managed by the maker without deploys.",
  },
];

export function PamPamTechAndFeatures({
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
