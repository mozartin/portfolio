"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiCheck, BiMinus, BiPlus } from "react-icons/bi";
import { router } from "@inertiajs/react";
import { Button } from "../../Shared/Button";
import { PaperGrain } from "../../Shared/PaperGrain";
import { StudioRule } from "../../Shared/StudioRule";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { ModuleInfoTip } from "./ModuleInfoTip";
import { useQuizState } from "../quiz/useQuizState";
import { translate } from "../quiz/i18n";
import { trackQuiz } from "../quiz/analytics";
import { buildEstimateBrief } from "../quiz/buildBrief";
import { derivedTypePrice } from "../quiz/computeEstimate";
import {
  aboutSizes,
  designOptions,
  formatEuro,
  getModule,
  moduleCategories,
  modules,
  recommendedByType,
  shopProductTiers,
  siteTypes,
  subscriptionHours,
  subscriptionReports,
  subscriptionResponse,
  templates,
} from "../quiz/quiz.config";
import TemplatePickerThumb from "../../../../templates/TemplatePickerThumb";

const STEPS = [
  { id: "type", labelKey: "step.type.title" },
  { id: "details", labelKey: "step.details.title" },
  { id: "design", labelKey: "step.design.title" },
  { id: "addons", labelKey: "step.addons.title" },
  { id: "plan", labelKey: "step.plan.title" },
];

function TemplateExampleCard({ template }) {
  const [touring, setTouring] = useState(false);

  return (
    <div
      onMouseEnter={() => setTouring(true)}
      onMouseLeave={() => setTouring(false)}
      className="overflow-hidden border border-plum/10 text-left"
    >
      <TemplatePickerThumb template={template} touring={touring} />
      <div className="px-3 py-2.5">
        <p className="font-heading text-sm font-bold">{template.name}</p>
        <p className="mt-0.5 line-clamp-2 font-regular text-xs text-plum/55">
          {template.blurb}
        </p>
      </div>
    </div>
  );
}

function OptionButton({
  selected,
  onClick,
  title,
  detail,
  price,
  disabled,
  badge,
  compact = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`w-full border text-left transition-all duration-200 ${
        compact ? "px-3 py-2.5" : "px-4 py-3.5"
      } ${
        disabled
          ? "cursor-not-allowed border-plum/5 bg-white/40 opacity-45"
          : selected
            ? "border-purple bg-white shadow-[0_0_0_1px_rgba(107,79,148,0.35)]"
            : "border-plum/10 bg-white/70 hover:border-lavender/60"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={`font-heading font-bold ${
                compact ? "text-sm md:text-base" : "text-base"
              }`}
            >
              {title}
            </p>
            {badge ? (
              <span className="rounded-full bg-purple/10 px-2 py-0.5 font-regular text-[10px] uppercase tracking-wide text-purple">
                {badge}
              </span>
            ) : null}
          </div>
          {detail ? (
            <p className="mt-0.5 font-regular text-xs text-plum/60">{detail}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          {price ? (
            <span className="font-heading text-sm font-bold text-purple">
              {price}
            </span>
          ) : null}
          <span
            className={`flex size-4 items-center justify-center rounded-full border ${
              selected ? "border-purple bg-purple text-white" : "border-plum/20"
            }`}
          >
            {selected ? <BiCheck className="size-3" /> : null}
          </span>
        </div>
      </div>
    </button>
  );
}

function LiveTotal({ estimate, t, open, setOpen }) {
  const from = estimate.flags.includes("from");
  return (
    <div className="border-b border-plum/8 pb-4">
      <div className="flex items-start justify-between gap-4">
        <button
          type="button"
          className="text-left font-regular text-xs text-plum/50 underline-offset-2 hover:text-plum/70 hover:underline"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? t("quiz.hideBreakdown") : t("quiz.breakdown")}
        </button>
        <p className="text-right font-heading text-lg font-bold text-plum">
          {t("quiz.build")}{" "}
          {formatEuro(estimate.build, { from })}
          <span className="ml-2 font-regular text-sm font-normal text-plum/45">
            + {t("quiz.subscription")} {formatEuro(estimate.subscription)}
            {t("quiz.perMonth")}
          </span>
        </p>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-3 space-y-1 overflow-hidden font-regular text-xs text-plum/65"
          >
            {estimate.lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-3">
                <span>{t(line.labelKey)}</span>
                <span className="font-heading font-bold text-plum">
                  {formatEuro(line.amount, { from: line.from })}
                </span>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function NotSureHelper({ t, onPick, onClose }) {
  const [q, setQ] = useState(0);
  const [suggested, setSuggested] = useState(null);

  const questions = [
    { key: "quiz.notSure.q1", yes: "booking" },
    { key: "quiz.notSure.q2", yes: "shop" },
    { key: "quiz.notSure.q3", yes: "blog" },
  ];

  const answer = (yes) => {
    if (yes) {
      setSuggested(questions[q].yes);
      return;
    }
    if (q < questions.length - 1) setQ(q + 1);
    else setSuggested("about");
  };

  const label = suggested
    ? t(siteTypes.find((x) => x.id === suggested)?.labelKey ?? suggested)
    : "";

  return (
    <div className="mt-4 border border-plum/10 bg-white/80 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-heading text-sm font-bold">{t("quiz.notSure.title")}</p>
        <button
          type="button"
          className="font-regular text-xs text-plum/50 hover:text-plum"
          onClick={onClose}
        >
          {t("quiz.notSure.close")}
        </button>
      </div>
      {!suggested ? (
        <>
          <p className="mb-3 font-regular text-sm text-plum/70">
            {t(questions[q].key)}
          </p>
          <div className="flex gap-2">
            <Button variant="primary-light" onClick={() => answer(true)}>
              {t("quiz.notSure.yes")}
            </Button>
            <Button variant="secondary-light" onClick={() => answer(false)}>
              {t("quiz.notSure.no")}
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="mb-3 font-regular text-sm text-plum/70">
            {t("quiz.notSure.suggest", { type: label })}
          </p>
          <Button
            variant="primary-light"
            onClick={() => {
              onPick(suggested);
              onClose();
            }}
          >
            {t("quiz.notSure.use")}
          </Button>
        </>
      )}
    </div>
  );
}

export function ServicesEstimator() {
  const m = useIsMobile();
  const quiz = useQuizState();
  const { state, estimate } = quiz;
  const t = (key, vars) => translate("en", key, vars);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [planOpen, setPlanOpen] = useState(false);
  const [helperOpen, setHelperOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const step = state.step ?? 0;

  const exampleTemplates = useMemo(() => templates.slice(0, 2), []);

  useEffect(() => {
    trackQuiz("step_view", { step });
  }, [step]);

  const canContinue = () => {
    if (step === 0) return Boolean(state.type);
    if (step === 1) {
      if (state.type === "about") return Boolean(state.typeAnswers?.size);
      if (state.type === "booking")
        return typeof state.typeAnswers?.deposit === "boolean";
      if (state.type === "shop") return Boolean(state.typeAnswers?.products);
      if (state.type === "blog")
        return typeof state.typeAnswers?.regular === "boolean";
      if (state.type === "quiz") return Boolean(state.typeAnswers?.quizCount);
      if (state.type === "company") return Boolean(state.typeAnswers?.pages);
      return true;
    }
    if (step === 2) {
      return state.design === "template" || state.design === "scratch";
    }
    return true;
  };

  const goNext = () => {
    if (!canContinue()) return;
    quiz.setStep(Math.min(step + 1, STEPS.length - 1));
  };
  const goBack = () => quiz.setStep(Math.max(step - 1, 0));

  const locked = estimate.locked;
  const recommended = useMemo(() => {
    const ids = recommendedByType[state.type] ?? [];
    return ids.filter((id) => !(locked[id] > 0));
  }, [state.type, locked]);

  const validateContact = () => {
    const c = state.contact ?? {};
    const next = {};
    if (!c.name?.trim()) next.name = t("result.required");
    if (!c.email?.trim()) next.email = t("result.required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) {
      next.email = t("result.invalidEmail");
    }
    if (!c.phone?.trim()) next.phone = t("result.required");
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const sendEstimate = () => {
    if (sending) return;
    if (!validateContact()) return;

    const message = buildEstimateBrief(state, "en");
    const contact = {
      name: state.contact.name.trim(),
      email: state.contact.email.trim(),
      phone: state.contact.phone.trim(),
      url: state.contact.url?.trim() ?? "",
    };

    setSending(true);
    setSendError("");

    router.post(
      "/contact",
      {
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        message,
      },
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          trackQuiz("estimate_sent", {
            build: estimate.build,
            subscription: estimate.subscription,
            type: state.type,
          });
          setSubmitted({
            contact,
            notes: state.notes?.trim() ?? "",
            build: formatEuro(estimate.build, {
              from: estimate.flags.includes("from"),
            }),
            subscription: `${formatEuro(estimate.subscription)}${t("quiz.perMonth")}`,
            brief: message,
          });
          setSending(false);
          try {
            sessionStorage.removeItem("services-estimate");
          } catch {
            // ignore
          }
        },
        onError: () => {
          setSendError(t("result.sendError"));
          setSending(false);
        },
        onFinish: () => setSending(false),
      }
    );
  };

  if (submitted) {
    return (
      <section
        id="estimator"
        className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
      >
        <PaperGrain />
        <div className="container relative z-10 mx-auto max-w-2xl">
          <motion.div
            initial={m ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={m ? { duration: 0 } : { duration: 0.55, ease: "easeOut" }}
            className="rounded-[14px] border border-plum/10 bg-white p-8 shadow-[0_12px_40px_-24px_rgba(15,10,26,0.35)] md:p-10"
          >
            <StudioRule align="left" className="mb-6" />
            <p className="mb-2 font-regular italic text-purple">Estimator</p>
            <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl">
              {t("result.successTitle")}
            </h2>
            <p className="mb-8 font-regular text-plum/70 md:text-md">
              {t("result.successLede")}
            </p>

            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.16em] text-purple/70">
              {t("result.successSummary")}
            </p>
            <dl className="space-y-3 border-y border-plum/10 py-5 font-regular text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-plum/55">{t("result.name")}</dt>
                <dd className="text-right font-medium text-plum">
                  {submitted.contact.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-plum/55">{t("result.email")}</dt>
                <dd className="text-right font-medium text-plum">
                  {submitted.contact.email}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-plum/55">{t("result.phone")}</dt>
                <dd className="text-right font-medium text-plum">
                  {submitted.contact.phone}
                </dd>
              </div>
              {submitted.contact.url ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-plum/55">{t("result.url")}</dt>
                  <dd className="text-right font-medium text-plum">
                    {submitted.contact.url}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <dt className="text-plum/55">{t("result.buildTotal")}</dt>
                <dd className="text-right font-heading font-bold text-purple">
                  {submitted.build}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-plum/55">{t("result.subTotal")}</dt>
                <dd className="text-right font-heading font-bold text-purple">
                  {submitted.subscription}
                </dd>
              </div>
            </dl>

            {submitted.notes ? (
              <p className="mt-5 font-regular text-sm text-plum/70">
                <span className="text-plum/50">{t("result.goalLabel")} </span>
                {submitted.notes}
              </p>
            ) : null}

            <pre className="mt-6 max-h-48 overflow-auto rounded-[8px] border border-plum/10 bg-mist/60 p-4 font-regular text-[12px] leading-relaxed text-plum/65 whitespace-pre-wrap">
              {submitted.brief}
            </pre>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary-light"
                className="flex-1 justify-center"
                href="/showcase"
              >
                {t("result.viewProjects")}
              </Button>
              <Button
                variant="outline-purple"
                className="flex-1 justify-center"
                href="/"
              >
                {t("result.backHome")}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="estimator"
      className="relative overflow-hidden bg-cream px-[5%] py-16 text-plum md:py-24 lg:py-28"
    >
      <PaperGrain />
      <div className="container relative z-10 mx-auto max-w-3xl">
        <motion.div
          className="mb-10 text-center"
          initial={m ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
        >
          <StudioRule className="mb-6" />
          <p className="mb-3 font-regular italic text-purple">Estimator</p>
          <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
            {t("quiz.title")}
          </h2>
          <p className="mx-auto max-w-xl font-regular text-plum/70 md:text-md">
            {t("quiz.subtitle")}
          </p>
        </motion.div>

        {/* Progress */}
        <div
          className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-plum/10"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
        >
          <div
            className="h-full bg-purple transition-all duration-300"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (i <= step) quiz.setStep(i);
              }}
              className={`px-2.5 py-1 font-heading text-xs tracking-wide transition-colors ${
                i === step
                  ? "text-purple"
                  : i < step
                    ? "text-plum/50 hover:text-plum"
                    : "text-plum/25"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <div className="border border-plum/10 bg-white/75 p-5 backdrop-blur-sm md:p-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-heading text-sm font-bold tracking-[0.16em] text-purple/70 uppercase">
              {t("quiz.stepOf", { current: step + 1, total: STEPS.length })}
            </p>
          </div>

          <LiveTotal
            estimate={estimate}
            t={t}
            open={breakdownOpen}
            setOpen={setBreakdownOpen}
          />

          {quiz.notice ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-plum/10 bg-mist/80 px-3 py-2 font-regular text-sm text-plum/70">
              <p>
                {t("step.addons.removedNotice", {
                  modules: quiz.notice.removed
                    .map((id) => t(getModule(id)?.labelKey ?? id))
                    .join(", "),
                })}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="font-heading text-xs font-bold text-purple"
                  onClick={quiz.undoNotice}
                >
                  {t("step.addons.undo")}
                </button>
                <button
                  type="button"
                  className="font-heading text-xs text-plum/50"
                  onClick={quiz.dismissNotice}
                >
                  {t("step.addons.dismiss")}
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={STEPS[step].id}
                initial={m ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={m ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                {step === 0 && (
                  <StepShell
                    title={t("step.type.title")}
                    subtitle={t("step.type.subtitle")}
                  >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {siteTypes.map((type) => {
                        const price = derivedTypePrice(type.id);
                        return (
                          <OptionButton
                            key={type.id}
                            compact
                            title={t(type.labelKey)}
                            detail={t(type.blurbKey)}
                            price={`${price.from || type.from ? t("quiz.from") + " " : ""}${formatEuro(price.amount)}`}
                            selected={state.type === type.id}
                            onClick={() => quiz.selectType(type.id)}
                          />
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      className="mt-4 font-regular text-sm text-purple underline-offset-2 hover:underline"
                      onClick={() => setHelperOpen((v) => !v)}
                    >
                      {t("quiz.notSure")}
                    </button>
                    {helperOpen ? (
                      <NotSureHelper
                        t={t}
                        onPick={quiz.selectType}
                        onClose={() => setHelperOpen(false)}
                      />
                    ) : null}
                  </StepShell>
                )}

                {step === 1 && (
                  <StepShell
                    title={t("step.details.title")}
                    subtitle={t("step.details.subtitle")}
                  >
                    {state.type === "about" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.about.q")}
                        </p>
                        <div className="grid gap-2">
                          {aboutSizes.map((size) => (
                            <OptionButton
                              key={size.id}
                              compact
                              title={t(size.labelKey)}
                              selected={state.typeAnswers?.size === size.id}
                              onClick={() => quiz.setTypeAnswer("size", size.id)}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {state.type === "booking" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.booking.q")}
                        </p>
                        <div className="grid gap-2">
                          <OptionButton
                            compact
                            title={t("step2.booking.yes")}
                            selected={state.typeAnswers?.deposit === true}
                            onClick={() => quiz.setTypeAnswer("deposit", true)}
                          />
                          <OptionButton
                            compact
                            title={t("step2.booking.no")}
                            selected={state.typeAnswers?.deposit === false}
                            onClick={() => quiz.setTypeAnswer("deposit", false)}
                          />
                        </div>
                      </>
                    )}

                    {state.type === "shop" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.shop.q")}
                        </p>
                        <div className="grid gap-2">
                          {shopProductTiers.map((tier) => (
                            <OptionButton
                              key={tier.id}
                              compact
                              title={t(tier.labelKey)}
                              selected={state.typeAnswers?.products === tier.id}
                              onClick={() =>
                                quiz.setTypeAnswer("products", tier.id)
                              }
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {state.type === "blog" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.blog.q")}
                        </p>
                        <div className="grid gap-2">
                          <OptionButton
                            compact
                            title={t("step2.blog.yes")}
                            selected={state.typeAnswers?.regular === true}
                            onClick={() => quiz.setTypeAnswer("regular", true)}
                          />
                          <OptionButton
                            compact
                            title={t("step2.blog.no")}
                            selected={state.typeAnswers?.regular === false}
                            onClick={() => quiz.setTypeAnswer("regular", false)}
                          />
                        </div>
                        {state.typeAnswers?.regular === false ? (
                          <div className="mt-4 border border-plum/10 bg-mist/70 px-4 py-3">
                            <p className="font-regular text-sm text-plum/70">
                              {t("step2.blog.tip")}
                            </p>
                            <Button
                              variant="secondary-light"
                              className="mt-3"
                              onClick={() => {
                                quiz.selectType("about");
                                quiz.setStep(0);
                              }}
                            >
                              {t("step2.blog.switch")}
                            </Button>
                          </div>
                        ) : null}
                      </>
                    )}

                    {state.type === "quiz" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.quiz.q")}
                        </p>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            className="flex size-9 items-center justify-center border border-plum/15"
                            onClick={() =>
                              quiz.setTypeAnswer(
                                "quizCount",
                                Math.max(1, (state.typeAnswers?.quizCount ?? 1) - 1)
                              )
                            }
                            aria-label="Decrease"
                          >
                            <BiMinus />
                          </button>
                          <span className="w-8 text-center font-heading text-lg font-bold">
                            {state.typeAnswers?.quizCount ?? 1}
                          </span>
                          <button
                            type="button"
                            className="flex size-9 items-center justify-center border border-plum/15"
                            onClick={() =>
                              quiz.setTypeAnswer(
                                "quizCount",
                                Math.min(3, (state.typeAnswers?.quizCount ?? 1) + 1)
                              )
                            }
                            aria-label="Increase"
                          >
                            <BiPlus />
                          </button>
                        </div>
                      </>
                    )}

                    {state.type === "company" && (
                      <>
                        <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                          {t("step2.company.q")}
                        </p>
                        <input
                          type="range"
                          min={5}
                          max={15}
                          value={state.typeAnswers?.pages ?? 5}
                          onChange={(e) =>
                            quiz.setTypeAnswer("pages", Number(e.target.value))
                          }
                          className="w-full accent-purple"
                          aria-valuetext={`${state.typeAnswers?.pages ?? 5} pages`}
                        />
                        <p className="mt-2 font-heading text-lg font-bold">
                          {state.typeAnswers?.pages ?? 5}
                        </p>
                        <p className="mt-1 font-regular text-xs text-plum/55">
                          {t("step2.company.hint")}
                        </p>
                      </>
                    )}
                  </StepShell>
                )}

                {step === 2 && (
                  <StepShell
                    title={t("step.design.title")}
                    subtitle={t("step.design.subtitle")}
                  >
                    <div className="grid gap-2">
                      {(() => {
                        const templateOpt = designOptions.find(
                          (opt) => opt.id === "template",
                        );
                        const scratchOpt = designOptions.find(
                          (opt) => opt.id === "scratch",
                        );
                        const templateSelected = state.design === "template";
                        const scratchSelected = state.design === "scratch";

                        return (
                          <>
                            <div
                              className={`border transition-all duration-200 ${
                                templateSelected
                                  ? "border-purple bg-white shadow-[0_0_0_1px_rgba(107,79,148,0.35)]"
                                  : "border-plum/10 bg-white/70 hover:border-lavender/60"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                                  <button
                                    type="button"
                                    onClick={() => quiz.setDesign("template")}
                                    aria-pressed={templateSelected}
                                    className="min-w-0 text-left"
                                  >
                                    <p className="font-heading text-sm font-bold md:text-base">
                                      {t(templateOpt.labelKey)}
                                    </p>
                                    <p className="mt-0.5 font-regular text-xs text-plum/60">
                                      {t(templateOpt.blurbKey)}
                                    </p>
                                  </button>
                                  <a
                                    href="/templates"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => quiz.setDesign("template")}
                                    className="shrink-0 self-start border border-purple/25 bg-purple/5 px-3 py-2 font-heading text-xs font-bold leading-snug text-purple transition-colors hover:border-purple/50 hover:bg-purple/10 sm:self-center"
                                  >
                                    {t("design.exploreAll")}
                                  </a>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => quiz.setDesign("template")}
                                  aria-pressed={templateSelected}
                                  className="flex shrink-0 items-center gap-2.5"
                                >
                                  <span className="font-heading text-sm font-bold text-purple">
                                    included
                                  </span>
                                  <span
                                    className={`flex size-4 items-center justify-center rounded-full border ${
                                      templateSelected
                                        ? "border-purple bg-purple text-white"
                                        : "border-plum/20"
                                    }`}
                                  >
                                    {templateSelected ? (
                                      <BiCheck className="size-3" />
                                    ) : null}
                                  </span>
                                </button>
                              </div>
                            </div>

                            {templateSelected ? (
                              <div className="px-0.5 pb-2 pt-3">
                                <p className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
                                  {t("design.examples")}
                                </p>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  {exampleTemplates.map((tpl) => (
                                    <TemplateExampleCard
                                      key={tpl.id}
                                      template={tpl}
                                    />
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            <OptionButton
                              compact
                              title={t(scratchOpt.labelKey)}
                              detail={t(scratchOpt.blurbKey)}
                              price={`+${formatEuro(scratchOpt.price)}`}
                              selected={scratchSelected}
                              onClick={() => quiz.setDesign("scratch")}
                            />

                            {scratchSelected ? (
                              <p className="px-0.5 pt-2 font-regular text-sm text-plum/65">
                                {t("design.scratchNote")}
                              </p>
                            ) : null}
                          </>
                        );
                      })()}
                    </div>
                  </StepShell>
                )}

                {step === 3 && (
                  <StepShell
                    title={t("step.addons.title")}
                    subtitle={t("step.addons.subtitle")}
                  >
                    {/* Included */}
                    {Object.keys(locked).some((id) => locked[id] > 0) ? (
                      <div className="mb-8">
                        <h4 className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-purple/70 uppercase">
                          {t("step.addons.included")}
                        </h4>
                        <ul className="space-y-2">
                          {Object.entries(locked)
                            .filter(([, qty]) => qty > 0)
                            .map(([id, qty]) => {
                              const mod = getModule(id);
                              return (
                                <li
                                  key={id}
                                  className="flex items-center justify-between border border-plum/8 bg-white/50 px-3 py-2 font-regular text-sm opacity-80"
                                >
                                  <span>
                                    {mod ? t(mod.labelKey) : id}
                                    {qty > 1 ? ` × ${qty}` : ""}
                                    <span className="ml-2 text-xs text-plum/45">
                                      {t("step.addons.lockedHint")}
                                    </span>
                                  </span>
                                  <span className="font-heading font-bold">
                                    {mod
                                      ? formatEuro(mod.price * qty, {
                                          from: mod.kind === "from",
                                        })
                                      : ""}
                                  </span>
                                </li>
                              );
                            })}
                        </ul>
                      </div>
                    ) : null}

                    {/* Recommended */}
                    {recommended.length ? (
                      <div className="mb-8">
                        <h4 className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-purple/70 uppercase">
                          {t("step.addons.recommended")}
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {recommended.map((id) => (
                            <ModuleTile
                              key={id}
                              id={id}
                              state={state}
                              locked={locked}
                              t={t}
                              onToggle={quiz.setModuleQty}
                              onAddDeps={quiz.addModuleWithDeps}
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* More */}
                    <button
                      type="button"
                      className="mb-3 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase"
                      onClick={() => setMoreOpen((v) => !v)}
                      aria-expanded={moreOpen}
                    >
                      {t("step.addons.more")} {moreOpen ? "−" : "+"}
                    </button>
                    {moreOpen ? (
                      <div className="space-y-6">
                        {moduleCategories.map((cat) => {
                          const items = modules.filter(
                            (mod) =>
                              mod.category === cat &&
                              !(locked[mod.id] > 0) &&
                              !recommended.includes(mod.id)
                          );
                          if (!items.length) return null;
                          return (
                            <div key={cat}>
                              <h4 className="mb-2 font-heading text-xs font-bold tracking-[0.16em] text-purple/70 uppercase">
                                {t(`cat.${cat}`)}
                              </h4>
                              <div className="grid gap-2">
                                {items.map((mod) => (
                                  <ModuleTile
                                    key={mod.id}
                                    id={mod.id}
                                    state={state}
                                    locked={locked}
                                    t={t}
                                    onToggle={quiz.setModuleQty}
                                    onAddDeps={quiz.addModuleWithDeps}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : null}

                    <p className="mt-6 font-regular text-sm text-plum/55">
                      {t("step.addons.otherHint")}
                    </p>
                    {estimate.missingForDiscount === 1 ? (
                      <p className="mt-3 font-regular text-sm text-purple">
                        {t("step.addons.discountHint")}
                      </p>
                    ) : null}
                    {estimate.discount > 0 ? (
                      <p className="mt-3 font-regular text-sm text-purple">
                        {t("step.addons.discountApplied", {
                          amount: formatEuro(estimate.discount),
                        })}
                      </p>
                    ) : null}
                  </StepShell>
                )}

                {step === 4 && (
                  <StepShell
                    title={t("step.plan.title")}
                    subtitle={t("step.plan.subtitle")}
                  >
                    <div className="grid gap-2">
                      {quiz.planPresets.map((preset) => {
                        const recommended =
                          (state.type === "booking" || state.type === "shop") &&
                          preset.id === "standard";
                        return (
                          <OptionButton
                            key={preset.id}
                            compact
                            title={t(preset.labelKey)}
                            badge={
                              preset.popular
                                ? t("plan.popular")
                                : recommended
                                  ? t("plan.recommended")
                                  : null
                            }
                            price={formatEuro(
                              computePresetPrice(preset.id)
                            ) + t("quiz.perMonth")}
                            selected={state.plan?.preset === preset.id}
                            onClick={() => quiz.setPlanPreset(preset.id)}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="mt-4 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase"
                      onClick={() => setPlanOpen((v) => !v)}
                      aria-expanded={planOpen}
                    >
                      {t("plan.customize")} {planOpen ? "−" : "+"}
                    </button>

                    {planOpen ? (
                      <div className="mt-4 space-y-5">
                        <PlanGroup
                          legend={t("plan.hours.label")}
                          options={subscriptionHours}
                          value={state.plan?.hours}
                          t={t}
                          onChange={(id) => quiz.setPlanCustom({ hours: id })}
                        />
                        <PlanGroup
                          legend={t("plan.report.label")}
                          options={subscriptionReports}
                          value={state.plan?.report}
                          t={t}
                          onChange={(id) => quiz.setPlanCustom({ report: id })}
                        />
                        <PlanGroup
                          legend={t("plan.response.label")}
                          options={subscriptionResponse}
                          value={state.plan?.response}
                          t={t}
                          onChange={(id) =>
                            quiz.setPlanCustom({ response: id })
                          }
                        />
                      </div>
                    ) : null}

                    <div className="mt-8 space-y-3 border-t border-plum/10 pt-6 font-regular text-sm">
                      <SummaryRow
                        label={t("result.buildTotal")}
                        value={formatEuro(estimate.build, {
                          from: estimate.flags.includes("from"),
                        })}
                        strong
                      />
                      <SummaryRow
                        label={t("result.subTotal")}
                        value={`${formatEuro(estimate.subscription)}${t("quiz.perMonth")}`}
                        strong
                      />
                      <p className="pt-2 text-plum/55">{t("result.terms")}</p>
                    </div>

                    <div className="mt-6 space-y-3">
                      <label className="block">
                        <span className="mb-1.5 block font-regular text-sm text-plum/60">
                          {t("result.goalLabel")}
                        </span>
                        <textarea
                          rows={2}
                          value={state.notes}
                          onChange={(e) => quiz.setNotes(e.target.value)}
                          placeholder={t("result.goalPlaceholder")}
                          className="w-full rounded-[8px] border border-plum/10 bg-white px-3 py-2.5 font-regular text-sm text-plum outline-none focus:border-purple focus:ring-2 focus:ring-purple/10"
                        />
                      </label>
                      {[
                        ["name", "result.name", true],
                        ["email", "result.email", true],
                        ["phone", "result.phone", true],
                        ["url", "result.url", false],
                      ].map(([field, key, required]) => (
                        <label key={field} className="block">
                          <span className="mb-1.5 block font-regular text-sm text-plum/60">
                            {t(key)}
                            {required ? (
                              <span className="ml-0.5 text-purple">*</span>
                            ) : null}
                          </span>
                          <input
                            type={field === "email" ? "email" : "text"}
                            required={required}
                            aria-required={required}
                            value={state.contact?.[field] ?? ""}
                            onChange={(e) => {
                              quiz.setContact({ [field]: e.target.value });
                              if (fieldErrors[field]) {
                                setFieldErrors((prev) => {
                                  const next = { ...prev };
                                  delete next[field];
                                  return next;
                                });
                              }
                            }}
                            className={`w-full rounded-[8px] border bg-white px-3 py-2.5 font-regular text-sm text-plum outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 ${
                              fieldErrors[field]
                                ? "border-red-400 ring-2 ring-red-50"
                                : "border-plum/10"
                            }`}
                          />
                          {fieldErrors[field] ? (
                            <p className="mt-1.5 font-regular text-xs text-red-500">
                              {fieldErrors[field]}
                            </p>
                          ) : null}
                        </label>
                      ))}
                    </div>

                    {sendError ? (
                      <p className="mt-4 font-regular text-sm text-red-500">
                        {sendError}
                      </p>
                    ) : null}

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Button
                        variant="primary-light"
                        className="flex-1 justify-center"
                        onClick={sendEstimate}
                        disabled={sending}
                      >
                        {sending ? t("result.sending") : t("result.send")}
                      </Button>
                      <Button
                        variant="secondary-light"
                        className="flex-1 justify-center"
                        href="/contact"
                      >
                        {t("result.contactPlain")}
                      </Button>
                    </div>
                  </StepShell>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {step < STEPS.length - 1 ? (
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-plum/8 pt-5">
              <Button
                variant="secondary-light"
                onClick={goBack}
                disabled={step === 0}
                className={step === 0 ? "pointer-events-none opacity-30" : ""}
              >
                {t("quiz.back")}
              </Button>
              <Button
                variant="secondary-light"
                onClick={goNext}
                disabled={!canContinue()}
                className={!canContinue() ? "opacity-40" : ""}
              >
                {t("quiz.continue")}
              </Button>
            </div>
          ) : (
            <div className="mt-8 flex justify-start border-t border-plum/8 pt-5">
              <Button variant="secondary-light" onClick={goBack}>
                {t("quiz.back")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function computePresetPrice(presetId) {
  const map = { essential: 19, standard: 54, active: 139 };
  return map[presetId] ?? 19;
}

function StepShell({ title, subtitle, children }) {
  return (
    <div>
      <h3 className="mb-2 font-heading text-2xl font-bold md:text-3xl">{title}</h3>
      <p className="mb-6 font-regular text-sm text-plum/60 md:text-base">
        {subtitle}
      </p>
      {children}
    </div>
  );
}

function SummaryRow({ label, value, strong }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className={strong ? "font-heading font-bold" : "text-plum/70"}>
        {label}
      </span>
      <span
        className={`shrink-0 ${
          strong
            ? "font-heading text-lg font-bold text-purple"
            : "font-heading font-bold"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function PlanGroup({ legend, options, value, onChange, t }) {
  return (
    <fieldset>
      <legend className="mb-2 font-heading text-xs font-bold tracking-[0.16em] text-plum/40 uppercase">
        {legend}
      </legend>
      <div className="grid gap-2">
        {options.map((opt) => (
          <OptionButton
            key={opt.id}
            compact
            title={t(opt.labelKey)}
            price={
              opt.price === 0 ? "-" : `+${formatEuro(opt.price)}${t("quiz.perMonth")}`
            }
            selected={value === opt.id}
            onClick={() => onChange(opt.id)}
          />
        ))}
      </div>
    </fieldset>
  );
}

function ModuleTile({ id, state, locked, t, onToggle, onAddDeps }) {
  const mod = getModule(id);
  if (!mod) return null;
  const qty = state.modules?.[id] ?? 0;
  const active = qty > 0;
  const reqs = mod.requires ?? [];
  const missing = reqs.filter(
    (r) => !(state.modules?.[r] > 0) && !(locked[r] > 0)
  );
  const blocked = missing.length > 0 && !active;

  return (
    <div
      className={`border px-3 py-2.5 transition-all ${
        active
          ? "border-purple bg-white"
          : blocked
            ? "border-plum/8 bg-white/40"
            : "border-plum/10 bg-white/60"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          className="min-w-0 flex-1 text-left"
          disabled={blocked}
          onClick={() => onToggle(id, active ? 0 : 1)}
        >
          <p className="inline-flex items-center font-heading text-sm font-bold">
            {t(mod.labelKey)}
            <ModuleInfoTip text={mod.blurbKey ? t(mod.blurbKey) : null} />
          </p>
          <p className="mt-0.5 font-regular text-xs text-plum/50">
            {formatEuro(mod.price, { from: mod.kind === "from" })}
            {mod.unitKey ? ` · ${t(mod.unitKey)}` : ""}
          </p>
        </button>
        {mod.kind === "perUnit" && (active || !blocked) ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="flex size-7 items-center justify-center border border-plum/15"
              onClick={() => onToggle(id, qty - 1)}
              aria-label="Decrease"
            >
              <BiMinus />
            </button>
            <span className="w-5 text-center font-heading text-sm font-bold">
              {qty}
            </span>
            <button
              type="button"
              className="flex size-7 items-center justify-center border border-plum/15"
              onClick={() => onToggle(id, Math.min(mod.max ?? 10, qty + 1))}
              aria-label="Increase"
            >
              <BiPlus />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={blocked}
            onClick={() => onToggle(id, active ? 0 : 1)}
            className={`mt-0.5 flex size-4 items-center justify-center rounded-full border ${
              active ? "border-purple bg-purple text-white" : "border-plum/20"
            }`}
            aria-pressed={active}
          >
            {active ? <BiCheck className="size-3" /> : null}
          </button>
        )}
      </div>
      {blocked ? (
        <p className="mt-2 font-regular text-xs text-plum/55">
          {t("step.addons.needs", {
            module: missing.map((m) => t(getModule(m)?.labelKey ?? m)).join(", "),
          })}{" "}
          <button
            type="button"
            className="font-heading font-bold text-purple"
            onClick={() => onAddDeps(id)}
          >
            [{t("step.addons.add")}]
          </button>
        </p>
      ) : null}
    </div>
  );
}
