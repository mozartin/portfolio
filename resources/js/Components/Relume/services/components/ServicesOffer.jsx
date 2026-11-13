"use client";

import { Button } from "../../Shared/Button";
import { StudioRule, StudioRuleWide } from "../../Shared/StudioRule";
import React, { useRef } from "react";
import { BiCheck } from "react-icons/bi";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { ModuleInfoTip } from "./ModuleInfoTip";
import {
  baseIncludes,
  bundles,
  formatEuro,
  moduleCategories,
  modules,
  moduleUnitPrice,
  isFromPrice,
  BASE_PRICE,
  EXTRA_PAGE_PRICE,
  startingPoints,
  subscriptionBase,
} from "../pricing";

function scrollToEstimator() {
  document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
}

const subscriptionRows = [
  {
    label: "Hosting base",
    price: `${formatEuro(subscriptionBase)}/mo`,
    blurb: "Domain, SSL, backups, monitoring, and technical updates.",
  },
  {
    label: "Edit hours",
    price: "€35 · €95 · €180",
    unit: "1 / 3 / 6 hrs",
    blurb: "Optional monthly edit time for small changes after launch.",
  },
  {
    label: "Activity report",
    price: "€25 · €60",
    blurb: "Monthly report, or monthly with recommendations.",
  },
  {
    label: "Faster response",
    price: "+€10 · +€30",
    blurb: "Next-day or same-day reply instead of within 3 days.",
  },
  {
    label: "Newsletters",
    price: "from €70",
    blurb: "Ongoing newsletter management, billed separately.",
  },
];

export function ServicesOffer() {
  return (
    <>
      <BaseAndBundles />
      <AddOnsGlance />
    </>
  );
}

function BaseAndBundles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="services"
      className="relative overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 45% 35% at 90% 10%, rgba(184, 164, 214, 0.22), transparent 55%)",
        }}
      />
      <div className="container relative z-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <motion.div
            initial={m ? false : { opacity: 0, y: 28 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
          >
            <StudioRule align="left" className="mb-6" />
            <p className="mb-3 font-regular italic text-purple">Services · The base</p>
            <h1 className="mb-3 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              From {formatEuro(BASE_PRICE)}
            </h1>
            <p className="mb-8 max-w-md font-regular text-plum/70">
              A focused site on a template, adapted to your brand. Extra pages
              are {formatEuro(EXTRA_PAGE_PRICE)} each - five pages land at{" "}
              {formatEuro(BASE_PRICE + EXTRA_PAGE_PRICE * 2)}.
            </p>
            <ul className="space-y-3">
              {baseIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3 font-regular text-sm">
                  <BiCheck className="mt-0.5 size-5 shrink-0 text-purple" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <StudioRuleWide tone="plum" className="my-8" />
            <p className="mb-2 font-heading text-lg font-bold">Design path</p>
            <p className="font-regular text-sm text-plum/70">
              <span className="text-plum">Template</span> - no surcharge. Brand
              colors, fonts, logo, and content are in the base.{" "}
              <span className="text-plum">From scratch</span> - +€50, longer
              timeline, staged approvals after a filled brief.
            </p>
          </motion.div>

          <motion.div
            initial={m ? false : { opacity: 0, y: 28 }}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={m ? { duration: 0 } : { duration: 0.6, delay: 0.12, ease: "easeOut" }}
          >
            <p className="mb-3 font-regular italic text-purple">Example builds</p>
            <h3 className="mb-6 font-heading text-2xl font-bold md:text-3xl">
              Typical starting points
            </h3>
            <ul className="divide-y divide-plum/10 border-y border-plum/10">
              {bundles.map((bundle) => (
                <li
                  key={bundle.id}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-heading text-lg font-bold">{bundle.label}</p>
                    <p className="mt-1 font-regular text-sm text-plum/60">
                      {bundle.detail}
                    </p>
                  </div>
                  <p className="shrink-0 font-heading text-lg font-bold text-purple">
                    {typeof bundle.price === "number"
                      ? formatEuro(bundle.price)
                      : formatEuro(bundle.price.from, { from: true })}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-regular text-sm text-plum/55">
              Starting points available:{" "}
              {startingPoints.map((t) => t.label).join(" · ")}.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AddOnsGlance() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const m = useIsMobile();
  const shouldAnimate = m || isInView;

  return (
    <section
      ref={ref}
      id="add-ons"
      className="relative overflow-hidden px-[5%] py-16 text-plum md:py-24"
      style={{
        background:
          "linear-gradient(180deg, #F3F0F6 0%, #E8E1F0 100%)",
      }}
    >
      <div className="container relative z-10">
        <motion.div
          className="mx-auto mb-12 max-w-lg text-center"
          initial={m ? false : { opacity: 0, y: 28 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
        >
          <StudioRule className="mb-6" />
          <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
            Add-ons
          </h2>
          <p className="font-regular text-plum/70 md:text-md">
            One-time modules on top of the base, plus a monthly plan for hosting
            and support. Five or more modules get a 10% discount. Some options
            depend on others (payment needs booking or a catalog; AI tools need
            an extra language).
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
          {moduleCategories.map((category) => {
            const items = modules.filter((mod) => mod.category === category);
            return (
              <div key={category}>
                <h3 className="mb-4 font-heading text-sm font-bold tracking-[0.18em] text-purple/70 uppercase">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {items.map((mod) => (
                    <li
                      key={mod.id}
                      className="flex items-baseline justify-between gap-3 border-b border-plum/8 pb-3 font-regular text-sm"
                    >
                      <span className="inline-flex min-w-0 items-baseline text-plum/80">
                        <span>
                          {mod.label}
                          {mod.unit ? (
                            <span className="text-plum/45"> · {mod.unit}</span>
                          ) : null}
                        </span>
                        <ModuleInfoTip text={mod.blurb} />
                      </span>
                      <span className="shrink-0 font-heading font-bold text-plum">
                        {formatEuro(moduleUnitPrice(mod), {
                          from: isFromPrice(mod),
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
                {category === "Integrations" ? (
                  <p className="mt-4 font-regular text-sm text-plum/55">
                    Other integrations are available on request - CRM, calendars,
                    mailing tools, and anything your workflow needs.
                  </p>
                ) : null}
              </div>
            );
          })}

          <div id="subscription">
            <h3 className="mb-4 font-heading text-sm font-bold tracking-[0.18em] text-purple/70 uppercase">
              Subscription
            </h3>
            <ul className="space-y-3">
              {subscriptionRows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 border-b border-plum/8 pb-3 font-regular text-sm"
                >
                  <span className="inline-flex min-w-0 items-baseline text-plum/80">
                    <span>
                      {row.label}
                      {row.unit ? (
                        <span className="text-plum/45"> · {row.unit}</span>
                      ) : null}
                    </span>
                    <ModuleInfoTip text={row.blurb} />
                  </span>
                  <span className="shrink-0 font-heading font-bold text-plum">
                    {row.price}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-regular text-sm text-plum/55">
              A typical setup is hosting base + 1 edit hour - about €54/mo.
            </p>
          </div>
        </div>

        <p className="mt-12 text-center font-regular text-sm text-plum/55">
          Also available on request: photo &amp; video, copywriting, redesigns,
          Google Ads setup, and custom features outside this list.
        </p>

        <div className="mt-10 text-center">
          <Button variant="primary-light" onClick={scrollToEstimator}>
            Build your estimate
          </Button>
        </div>
      </div>
    </section>
  );
}
