"use client";

import { Button } from "../../Shared/Button";
import { StudioAtmosphere } from "../../Shared/StudioAtmosphere";
import { StudioFrame } from "../../Shared/StudioFrame";
import { StudioRule } from "../../Shared/StudioRule";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function Header44() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      ref={ref}
      id="about-header"
      className="relative flex min-h-[100dvh] items-center overflow-hidden px-[5%] pb-10 pt-24 text-white md:pb-12 md:pt-28"
    >
      <StudioAtmosphere intensity="default" />

      <div className="container relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <motion.div
            className="w-full max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease }}
          >
            <StudioRule align="left" className="mb-5 md:mb-6" />
            <p className="mb-2 font-regular italic text-lavender md:mb-3">
              Hi, I&apos;m Olena
            </p>
            <h1 className="mb-4 font-heading text-5xl font-bold md:mb-5 md:text-7xl lg:text-8xl xl:text-9xl">
              Meet me
            </h1>
            <p className="max-w-md font-regular text-white/85 md:text-md">
              Full-stack web developer with production experience since 2023.
              I build web products with clean architecture, clear communication,
              and reliable results.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 md:mt-7">
              <Button href="/services">Services</Button>
              <Button variant="secondary" href="/contact">
                Contact
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="mx-auto w-full max-w-sm justify-self-end lg:mx-0 lg:max-w-md xl:max-w-[26rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55, delay: inView ? 0.1 : 0, ease }}
          >
            <StudioFrame
              tone="dark"
              glow
              className="ml-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:max-w-none"
            >
              <img
                src="/images/about/portrait-home.jpg"
                alt="Olena Beliavska"
                width={682}
                height={1024}
                className="aspect-[3/4] h-auto max-h-[min(64vh,36rem)] w-full object-cover object-[center_20%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/25 via-transparent to-transparent" />
            </StudioFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
