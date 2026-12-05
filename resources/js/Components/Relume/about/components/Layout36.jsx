"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { CropMark, StudioFrame } from "../../Shared/StudioFrame";

const craft = ["Figma → UI", "Laravel · React", "Filament admin", "Ship & host"];

export function Layout36() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="about-purpose"
      className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      {/* Soft paper grain — kept light so copy stays readable */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vertical studio rail label */}
      <motion.p
        className="pointer-events-none absolute left-[1.5%] top-1/2 hidden -translate-y-1/2 -rotate-90 font-heading text-[10px] font-bold uppercase tracking-[0.35em] text-plum/25 lg:block"
        aria-hidden
        initial={m ? false : { opacity: 0 }}
        animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Studio notes
      </motion.p>

      <CropMark
        tone="plum"
        className="left-[4%] top-[10%] hidden opacity-50 md:block"
      />
      <CropMark
        tone="plum"
        className="right-[4%] top-[10%] hidden rotate-90 opacity-50 md:block"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Copy */}
          <div className="relative z-10 w-full lg:col-span-5 lg:pr-2">
            <motion.div
              className="mb-5 flex items-center gap-3"
              initial={m ? false : { opacity: 0, x: -12 }}
              animate={
                shouldAnimate ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }
              }
              transition={
                m ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }
              }
            >
              <span className="font-heading text-xs font-bold tracking-[0.22em] text-purple/70">
                01
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-purple/50 to-transparent" />
              <p className="font-regular italic text-purple">
                The person behind the work
              </p>
            </motion.div>

            <motion.h2
              className="mb-6 font-heading text-4xl font-bold leading-[1.12] text-plum md:mb-7 md:text-5xl lg:text-[3.25rem] xl:text-6xl"
              initial={m ? false : { opacity: 0, y: 36 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              transition={
                m ? { duration: 0 } : { duration: 0.7, delay: 0.08, ease: "easeOut" }
              }
            >
              Development
              <br />
              with purpose,
              <br />
              <span className="text-purple">not just code</span>
            </motion.h2>

            <motion.p
              className="mb-8 max-w-md font-regular text-plum/85 md:text-md"
              initial={m ? false : { opacity: 0, y: 24 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={
                m ? { duration: 0 } : { duration: 0.6, delay: 0.2, ease: "easeOut" }
              }
            >
              I build modern, responsive websites and web apps end to end —
              concept, design, code and deployment. Clients get a site they can
              run, not just a pile of files.
            </motion.p>

            <motion.ul
              className="flex flex-wrap gap-2"
              initial={m ? false : { opacity: 0, y: 16 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={
                m ? { duration: 0 } : { duration: 0.5, delay: 0.32, ease: "easeOut" }
              }
            >
              {craft.map((item) => (
                <li
                  key={item}
                  className="rounded-[8px] border border-plum/10 bg-white/70 px-3 py-1.5 font-regular text-xs text-plum/70 backdrop-blur-sm md:text-[13px]"
                >
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Media — offset, layered */}
          <motion.div
            className="relative lg:col-span-7"
            initial={m ? false : { opacity: 0, y: 40, rotate: 0 }}
            animate={
              shouldAnimate
                ? { opacity: 1, y: 0, rotate: 0 }
                : { opacity: 0, y: 40, rotate: 0 }
            }
            transition={
              m ? { duration: 0 } : { duration: 0.85, delay: 0.15, ease: "easeOut" }
            }
          >
            {/* Back plate */}
            <div
              className="absolute -inset-x-3 -bottom-4 -top-6 rounded-[18px] border border-plum/8 bg-white/40 md:-right-6 md:left-8 lg:left-12"
              aria-hidden
            />
            <div className="relative md:ml-8 lg:ml-10 lg:-rotate-1 xl:ml-14">
              <StudioFrame tone="dark" glow className="relative z-10">
                <img
                  src="/images/about/portrait-laptop-work.jpg"
                  alt="Olena Beliavska working at a laptop"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-plum/20 via-transparent to-transparent" />
              </StudioFrame>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
