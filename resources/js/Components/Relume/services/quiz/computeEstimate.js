import {
  ADDON_DISCOUNT_RATE,
  ADDON_DISCOUNT_THRESHOLD,
  BASE_PRICE,
  BASE_PAGES,
  EXTRA_PAGE_PRICE,
  SUBSCRIPTION_BASE,
  aboutSizes,
  designOptions,
  getModule,
  moduleById,
  planPresets,
  shopProductTiers,
  siteTypes,
  subscriptionHours,
  subscriptionReports,
  subscriptionResponse,
} from "./quiz.config";

/**
 * Ensure required modules are present for any selected module.
 * Returns a new modules map (does not mutate).
 */
export function resolveDependencies(modules = {}) {
  const next = { ...modules };
  let changed = true;
  while (changed) {
    changed = false;
    for (const [id, qty] of Object.entries(next)) {
      if (!qty) continue;
      const mod = getModule(id);
      if (!mod) continue;
      for (const req of mod.requires ?? []) {
        if (!(next[req] > 0)) {
          next[req] = 1;
          changed = true;
        }
      }
      if (mod.requiresAny?.length) {
        const ok = mod.requiresAny.some((r) => next[r] > 0);
        if (!ok) {
          next[mod.requiresAny[0]] = 1;
          changed = true;
        }
      }
    }
  }
  return next;
}

/**
 * Drop modules whose requirements are no longer met.
 * Returns { modules, removed: string[] }.
 */
export function pruneDependents(modules = {}) {
  const next = { ...modules };
  const removed = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (const [id, qty] of Object.entries(next)) {
      if (!qty) continue;
      const mod = getModule(id);
      if (!mod) continue;
      const reqOk = (mod.requires ?? []).every((r) => next[r] > 0);
      const anyOk =
        !mod.requiresAny?.length ||
        mod.requiresAny.some((r) => next[r] > 0);
      if (!reqOk || !anyOk) {
        next[id] = 0;
        removed.push(id);
        changed = true;
      }
    }
  }
  return { modules: next, removed };
}

function typeConfig(typeId) {
  return siteTypes.find((t) => t.id === typeId) ?? null;
}

/** Module quantities locked by the selected type presets (+ step-2 structural qty). */
export function getLockedModules(state) {
  const locked = {};
  const type = typeConfig(state.type);
  if (!type) return locked;

  for (const p of type.presets) {
    locked[p.id] = Math.max(locked[p.id] ?? 0, p.qty);
  }

  const a = state.typeAnswers ?? {};

  if (state.type === "about") {
    const size = aboutSizes.find((s) => s.id === a.size) ?? aboutSizes[1];
    if (size.extraPages > 0) {
      locked.extraPage = Math.max(locked.extraPage ?? 0, size.extraPages);
    }
  }

  if (state.type === "booking" && a.deposit) {
    locked.deposit = 1;
  }

  if (state.type === "quiz") {
    const count = Math.min(5, Math.max(1, Number(a.quizCount) || 1));
    locked.quiz = count;
  }

  if (state.type === "company") {
    const pages = Math.min(15, Math.max(5, Number(a.pages) || 5));
    const extra = Math.max(0, pages - BASE_PAGES);
    locked.extraPage = extra;
  }

  return locked;
}

/** Step-2 surcharges that are not modules (e.g. shop product tier). */
export function getStep2Surcharges(state) {
  const lines = [];
  const flags = [];
  if (state.type === "shop") {
    const tier =
      shopProductTiers.find((t) => t.id === state.typeAnswers?.products) ??
      shopProductTiers[0];
    if (tier.surcharge > 0) {
      lines.push({
        id: `surcharge:${tier.id}`,
        labelKey: tier.labelKey,
        amount: tier.surcharge,
        group: "adjustment",
      });
    }
    if (tier.byQuote) {
      flags.push("byQuote");
    }
  }
  return { lines, flags };
}

function lineAmount(mod, qty) {
  return mod.price * qty;
}

/**
 * Pure estimate calculator.
 * @param {object} state
 * @returns {{ build: number, subscription: number, lines: object[], flags: string[], discount: number, addonCount: number, addonSubtotal: number, missingForDiscount: number, locked: object, resolvedModules: object }}
 */
export function computeEstimate(state) {
  const lines = [];
  const flags = new Set();
  const type = typeConfig(state.type);

  lines.push({
    id: "base",
    labelKey: "line.base",
    amount: BASE_PRICE,
    group: "base",
  });

  const locked = getLockedModules(state);

  // Locked / preset / step-2 structural modules
  for (const [id, qty] of Object.entries(locked)) {
    if (!qty) continue;
    const mod = getModule(id);
    if (!mod) continue;
    if (mod.kind === "from") flags.add("from");
    lines.push({
      id: `locked:${id}`,
      labelKey: mod.labelKey,
      amount: lineAmount(mod, qty),
      qty,
      group: "preset",
      moduleId: id,
      from: mod.kind === "from",
    });
  }

  // Step-2 non-module surcharges
  const surcharges = getStep2Surcharges(state);
  for (const line of surcharges.lines) lines.push(line);
  for (const f of surcharges.flags) flags.add(f);

  // Design
  const design =
    designOptions.find((d) => d.id === state.design) ?? designOptions[0];
  if (design.price > 0) {
    lines.push({
      id: "design",
      labelKey: design.labelKey,
      amount: design.price,
      group: "design",
    });
  }

  // Resolve optional add-ons (step 4), excluding locked quantities already counted
  const rawAddons = { ...(state.modules ?? {}) };
  for (const [id, lockedQty] of Object.entries(locked)) {
    if ((rawAddons[id] ?? 0) <= lockedQty) {
      delete rawAddons[id];
    } else {
      rawAddons[id] = rawAddons[id] - lockedQty;
    }
  }

  const resolvedAddons = resolveDependencies(rawAddons);
  // If resolveDependencies added a req that is already locked, don't double-count
  for (const [id, lockedQty] of Object.entries(locked)) {
    if (resolvedAddons[id]) {
      // requirement already satisfied by lock - remove from addons if it was only auto-added
      if ((state.modules?.[id] ?? 0) <= lockedQty) {
        delete resolvedAddons[id];
      }
    }
  }

  // Re-check: for funnels, if newsletter was auto-added and not locked, keep it
  const addonLines = [];
  let addonSubtotal = 0;
  let addonCount = 0;

  for (const [id, qty] of Object.entries(resolvedAddons)) {
    if (!qty) continue;
    const mod = getModule(id);
    if (!mod) continue;
    if (mod.kind === "from") flags.add("from");
    const amount = lineAmount(mod, qty);
    addonLines.push({
      id: `addon:${id}`,
      labelKey: mod.labelKey,
      amount,
      qty,
      group: "addon",
      moduleId: id,
      from: mod.kind === "from",
    });
    addonSubtotal += amount;
    addonCount += 1; // distinct add-ons
  }

  lines.push(...addonLines);

  let discount = 0;
  if (addonCount >= ADDON_DISCOUNT_THRESHOLD) {
    discount = Math.round(addonSubtotal * ADDON_DISCOUNT_RATE);
    lines.push({
      id: "discount",
      labelKey: "line.discount",
      amount: -discount,
      group: "discount",
    });
  }

  const build = lines.reduce((sum, l) => sum + l.amount, 0);

  // Subscription
  let plan = state.plan ?? { preset: "essential", hours: "h0", report: "r0", response: "d3" };
  if (plan.preset && plan.preset !== "custom") {
    const preset = planPresets.find((p) => p.id === plan.preset);
    if (preset) {
      plan = {
        ...plan,
        hours: preset.hours,
        report: preset.report,
        response: preset.response,
      };
    }
  }
  const hours =
    subscriptionHours.find((h) => h.id === plan.hours) ?? subscriptionHours[0];
  const report =
    subscriptionReports.find((r) => r.id === plan.report) ??
    subscriptionReports[0];
  const response =
    subscriptionResponse.find((r) => r.id === plan.response) ??
    subscriptionResponse[0];

  const subscription =
    SUBSCRIPTION_BASE + hours.price + report.price + response.price;

  if (type?.from || flags.has("from") || flags.has("byQuote")) {
    flags.add("from");
  }

  const missingForDiscount = Math.max(0, ADDON_DISCOUNT_THRESHOLD - addonCount);

  // Merged module map for UI (locked + addons)
  const resolvedModules = { ...locked };
  for (const [id, qty] of Object.entries(resolvedAddons)) {
    resolvedModules[id] = (resolvedModules[id] ?? 0) + qty;
  }

  return {
    build,
    subscription,
    lines,
    flags: [...flags],
    discount,
    addonCount,
    addonSubtotal,
    missingForDiscount,
    locked,
    resolvedModules,
    planResolved: { hours: hours.id, report: report.id, response: response.id },
  };
}

/** Derived type card price (base + presets only). */
export function derivedTypePrice(typeId) {
  const type = typeConfig(typeId);
  if (!type) return { amount: BASE_PRICE, from: false };
  let amount = BASE_PRICE;
  let from = Boolean(type.from);
  for (const p of type.presets) {
    const mod = moduleById[p.id];
    if (!mod) continue;
    amount += mod.price * p.qty;
    if (mod.kind === "from") from = true;
  }
  return { amount, from };
}

export function applyPlanPreset(presetId) {
  const preset = planPresets.find((p) => p.id === presetId);
  if (!preset) return null;
  return {
    preset: preset.id,
    hours: preset.hours,
    report: preset.report,
    response: preset.response,
  };
}

export { EXTRA_PAGE_PRICE, BASE_PAGES };
