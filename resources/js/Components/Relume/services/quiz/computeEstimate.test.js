import { describe, expect, it } from "vitest";
import {
  computeEstimate,
  derivedTypePrice,
  pruneDependents,
  resolveDependencies,
} from "./computeEstimate";
import { createInitialState } from "./quiz.config";

function baseState(overrides = {}) {
  return {
    ...createInitialState(),
    ...overrides,
    typeAnswers: { ...(overrides.typeAnswers ?? {}) },
    modules: { ...(overrides.modules ?? {}) },
    plan: { ...createInitialState().plan, ...(overrides.plan ?? {}) },
  };
}

describe("derivedTypePrice", () => {
  it("about = 300", () => {
    expect(derivedTypePrice("about")).toEqual({ amount: 300, from: false });
  });
  it("booking = 550", () => {
    expect(derivedTypePrice("booking").amount).toBe(550);
  });
  it("shop = from 950", () => {
    expect(derivedTypePrice("shop")).toEqual({ amount: 950, from: true });
  });
  it("blog = 420", () => {
    expect(derivedTypePrice("blog").amount).toBe(420);
  });
  it("quiz = 380", () => {
    expect(derivedTypePrice("quiz").amount).toBe(380);
  });
  it("company = 380", () => {
    expect(derivedTypePrice("company").amount).toBe(380);
  });
});

describe("computeEstimate acceptance", () => {
  it("about, one page, template, Essential -> build 300, subscription 19", () => {
    const r = computeEstimate(
      baseState({
        type: "about",
        typeAnswers: { size: "one" },
        design: "template",
        plan: { preset: "essential" },
      })
    );
    expect(r.build).toBe(300);
    expect(r.subscription).toBe(19);
  });

  it("booking, template -> 550", () => {
    const r = computeEstimate(
      baseState({ type: "booking", design: "template" })
    );
    expect(r.build).toBe(550);
  });

  it("booking + deposit + scratch design -> 680", () => {
    const r = computeEstimate(
      baseState({
        type: "booking",
        typeAnswers: { deposit: true },
        design: "scratch",
      })
    );
    expect(r.build).toBe(680);
  });

  it('shop, 20-100 products, template -> 1150, flagged "from"', () => {
    const r = computeEstimate(
      baseState({
        type: "shop",
        typeAnswers: { products: "20to100" },
        design: "template",
      })
    );
    expect(r.build).toBe(1150);
    expect(r.flags).toContain("from");
  });

  it("blog + extraLanguage + newsletter + fullAdmin + scratch -> 850, no discount", () => {
    const r = computeEstimate(
      baseState({
        type: "blog",
        design: "scratch",
        modules: {
          extraLanguage: 1,
          newsletter: 1,
          fullAdmin: 1,
        },
      })
    );
    expect(r.build).toBe(850);
    expect(r.discount).toBe(0);
    expect(r.addonCount).toBe(3);
  });

  it("about + 5 integrations -> build 552 with 10% discount", () => {
    const r = computeEstimate(
      baseState({
        type: "about",
        typeAnswers: { size: "three" },
        modules: {
          whatsappButton: 1,
          googleReviews: 1,
          businessProfile: 1,
          instagram: 1,
          leadAlerts: 1,
        },
      })
    );
    expect(r.addonSubtotal).toBe(280);
    expect(r.discount).toBe(28);
    expect(r.build).toBe(552);
  });

  it("funnels without newsletter auto-adds newsletter", () => {
    const resolved = resolveDependencies({ funnels: 1 });
    expect(resolved.newsletter).toBe(1);
    expect(resolved.funnels).toBe(1);

    const r = computeEstimate(
      baseState({
        type: "about",
        modules: { funnels: 1 },
      })
    );
    expect(r.resolvedModules.newsletter).toBe(1);
    expect(r.resolvedModules.funnels).toBe(1);
    // 300 + 150 + 100 = 550
    expect(r.build).toBe(550);
  });

  it("removing booking prunes deposit, calendarSync, reminders", () => {
    const { modules, removed } = pruneDependents({
      booking: 0,
      deposit: 1,
      calendarSync: 1,
      reminders: 1,
      whatsappButton: 1,
    });
    expect(modules.deposit).toBe(0);
    expect(modules.calendarSync).toBe(0);
    expect(modules.reminders).toBe(0);
    expect(modules.whatsappButton).toBe(1);
    expect(removed).toEqual(
      expect.arrayContaining(["deposit", "calendarSync", "reminders"])
    );
  });

  it("Subscription Standard -> 54; Active -> 139; custom 3h+analysis+same day -> 204", () => {
    expect(
      computeEstimate(
        baseState({ type: "about", plan: { preset: "standard" } })
      ).subscription
    ).toBe(54);

    expect(
      computeEstimate(
        baseState({ type: "about", plan: { preset: "active" } })
      ).subscription
    ).toBe(139);

    expect(
      computeEstimate(
        baseState({
          type: "about",
          plan: {
            preset: "custom",
            hours: "h3",
            report: "r2",
            response: "d0",
          },
        })
      ).subscription
    ).toBe(204);
  });
});
