"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RxChevronRight } from "react-icons/rx";
import { motion, useInView } from "framer-motion";
import { Button } from "../../Shared/Button";
import { StudioRule } from "../../Shared/StudioRule";
import { templates } from "../../../../templates/registry";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { HomeTemplateFlipCard } from "./HomeTemplateFlipCard";

const SLOT_COUNT = 3;
const FLIP_PAUSE_MS = 3200;
const FLIP_DURATION_MS = 700;

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function pickUnused(deck, usedSlugs) {
  const available = deck.filter((tpl) => !usedSlugs.has(tpl.slug));
  if (!available.length) return deck[Math.floor(Math.random() * deck.length)];
  return available[Math.floor(Math.random() * available.length)];
}

function showingOf(slot) {
  return slot.flipped ? slot.back : slot.front;
}

/** Slugs currently face-up across all slots. */
function visibleSlugs(list) {
  return new Set(list.map((slot) => showingOf(slot).slug));
}

function buildInitialSlots(deck) {
  const pool = shuffle(deck);
  const fronts = pool.slice(0, SLOT_COUNT);
  const used = new Set(fronts.map((tpl) => tpl.slug));

  return fronts.map((front) => {
    const back = pickUnused(pool, used);
    used.add(back.slug);
    return { front, back, flipped: false };
  });
}

export function HomeTemplates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.25 });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  const deck = useMemo(() => templates.filter(Boolean), []);
  const [slots, setSlots] = useState(() => buildInitialSlots(deck));
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const flipLock = useRef(false);
  const lastSlot = useRef(-1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const flipOne = useCallback(() => {
    if (flipLock.current || deck.length < SLOT_COUNT + 1) return;
    flipLock.current = true;

    const candidates = [0, 1, 2].filter((i) => i !== lastSlot.current);
    const pickFrom = candidates.length ? candidates : [0, 1, 2];
    const flippedIndex =
      pickFrom[Math.floor(Math.random() * pickFrom.length)];
    lastSlot.current = flippedIndex;

    // Assign a unique template to the face we're about to reveal, then flip
    setSlots((prev) => {
      const next = prev.map((slot) => ({ ...slot }));
      const slot = next[flippedIndex];
      const blocked = new Set(
        next
          .filter((_, i) => i !== flippedIndex)
          .map((s) => showingOf(s).slug)
      );
      blocked.add(showingOf(slot).slug);

      const incoming = pickUnused(deck, blocked);
      if (slot.flipped) {
        slot.front = incoming;
        slot.flipped = false;
      } else {
        slot.back = incoming;
        slot.flipped = true;
      }
      return next;
    });

    // Prep the hidden face for the next flip (must not match any visible)
    window.setTimeout(() => {
      setSlots((prev) => {
        const next = prev.map((slot) => ({ ...slot }));
        const slot = next[flippedIndex];
        if (!slot) return prev;
        const blocked = visibleSlugs(next);
        if (slot.flipped) {
          slot.front = pickUnused(deck, blocked);
        } else {
          slot.back = pickUnused(deck, blocked);
        }
        return next;
      });
      flipLock.current = false;
    }, FLIP_DURATION_MS + 80);
  }, [deck]);

  useEffect(() => {
    if (!isInView || paused || reduceMotion || deck.length < 4) return undefined;

    const id = window.setInterval(flipOne, FLIP_PAUSE_MS);
    return () => window.clearInterval(id);
  }, [isInView, paused, reduceMotion, deck.length, flipOne]);

  useEffect(() => {
    if (!isInView || paused || !reduceMotion || deck.length < 4) return undefined;

    const id = window.setInterval(() => {
      setSlots((prev) => {
        const candidates = prev
          .map((_, i) => i)
          .filter((i) => i !== lastSlot.current);
        const pickFrom = candidates.length ? candidates : prev.map((_, i) => i);
        const index = pickFrom[Math.floor(Math.random() * pickFrom.length)];
        lastSlot.current = index;

        const next = prev.map((slot) => ({ ...slot }));
        const blocked = new Set(
          next
            .filter((_, i) => i !== index)
            .map((s) => showingOf(s).slug)
        );
        blocked.add(showingOf(next[index]).slug);
        const replacement = pickUnused(deck, blocked);
        if (next[index].flipped) next[index].back = replacement;
        else next[index].front = replacement;
        return next;
      });
    }, FLIP_PAUSE_MS);

    return () => window.clearInterval(id);
  }, [isInView, paused, reduceMotion, deck]);

  return (
    <section
      ref={ref}
      id="home-templates"
      className="relative overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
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
          <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            Templates for your next site
          </h2>
          <p className="font-regular text-plum/70 md:text-md">
            Explore directions that already feel finished — then we adapt the
            look, content and features to your business.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {slots.map((slot, index) => (
            <HomeTemplateFlipCard
              key={index}
              front={slot.front}
              back={slot.back}
              flipped={slot.flipped}
              stagger={index * 0.12}
              reduceMotion={reduceMotion}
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
