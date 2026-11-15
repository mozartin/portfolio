"use client";

import { Button } from "../../Shared/Button";
import React from "react";
import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { StudioFrame } from "../../Shared/StudioFrame";
import { StudioRule } from "../../Shared/StudioRule";

function BeautyMangoGradientBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1a14] via-[#1B2A1F] to-[#243528]" />

      <motion.div
        className="absolute h-[480px] w-[480px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)",
          filter: "blur(100px)",
          top: "-12%",
          left: "-8%",
        }}
        animate={{
          x: [0, 50, -15, 0],
          y: [0, 25, -15, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute h-[420px] w-[420px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, #E8A04A 0%, transparent 70%)",
          filter: "blur(90px)",
          bottom: "-15%",
          right: "5%",
        }}
        animate={{
          x: [0, -35, 25, 0],
          y: [0, -25, 20, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function BeautyMangoHero() {
  const m = useIsMobile();

  return (
    <section
      id="showcase-hero"
      className="relative overflow-hidden px-[5%] py-16 text-white md:py-24 lg:py-28"
    >
      {m ? (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0f1a14] via-[#1B2A1F] to-[#243528]" />
      ) : (
        <BeautyMangoGradientBg />
      )}

      <div className="container relative z-10">
        <Link
          href="/showcase"
          className="mb-8 inline-flex font-regular text-sm text-white/60 transition-colors hover:text-white"
        >
          ← All projects
        </Link>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="w-full">
            <StudioRule align="left" className="mb-6" />
            <p className="mb-3 font-regular italic text-[#D4AF37]/90 md:mb-4">
              Client project · Studio website
            </p>
            <h1 className="mb-5 font-heading text-5xl font-bold md:mb-6 md:text-8xl lg:text-9xl">
              Beauty Mango
            </h1>
            <p className="max-w-md font-regular text-white/85 md:text-md">
              A premium multilingual site for a laser hair removal studio in
              Rotterdam: editorial brand UI, transparent pricing, Altegio
              booking, and an AI assistant grounded in live studio knowledge.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button
                href="https://www.beautymango.nl/en"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live site
              </Button>
              <Button variant="secondary" href="/contact">
                Contact me
              </Button>
            </div>
          </div>

          <div className="w-full">
            <a
              href="https://www.beautymango.nl/en"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <StudioFrame tone="light">
                <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="mx-4 flex-1">
                    <div className="rounded-[4px] bg-white px-3 py-1 text-center font-regular text-xs text-gray-500">
                      beautymango.nl
                    </div>
                  </div>
                </div>
                <img
                  src="/images/showcase/beautymango-hero.jpg"
                  alt="Beauty Mango hero: forest green brand stage with treatment photo"
                  className="block h-auto w-full"
                />
              </StudioFrame>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
