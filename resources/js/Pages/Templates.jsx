"use client";

import SeoHead from "../Components/SeoHead";
import { Navbar1 } from "../Components/Relume/Shared/Navbar1";
import { Footer7 } from "../Components/Relume/Shared/Footer7";
import { StudioRule } from "../Components/Relume/Shared/StudioRule";
import TemplateCard from "../templates/TemplateCard";
import { templates } from "../templates/registry";
import { motion } from "framer-motion";

export default function Templates() {
  return (
    <>
      <SeoHead
        title="Templates"
        description="Starting points for a client site. Each template keeps its own type, color, and layout."
        path="/templates"
      />
      <Navbar1 />

      <section className="relative overflow-hidden bg-mist px-[5%] pb-2 pt-10 text-plum md:pb-4 md:pt-14 lg:pt-16">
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <StudioRule align="left" className="mb-4" />
            <p className="mb-2 font-regular italic text-purple md:mb-3">
              Choose a direction
            </p>
            <h1 className="mb-3 font-heading text-5xl font-bold md:mb-4 md:text-7xl lg:text-8xl">
              Templates
            </h1>
            <p className="max-w-xl font-regular text-plum/70 md:text-md">
              A few ways a site can open. Open any preview to see the full page,
              with its own type and layout.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mist px-[5%] pb-16 pt-10 text-plum md:pb-24 md:pt-12 lg:pb-28">
        <div className="container relative z-10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
            {templates.map((template, index) => (
              <TemplateCard
                key={template.slug}
                template={template}
                stagger={(index % 3) * 0.16 + Math.floor(index / 3) * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer7 />
    </>
  );
}
