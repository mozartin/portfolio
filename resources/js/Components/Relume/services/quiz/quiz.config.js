/**
 * Single source of truth for the website estimate quiz.
 * All prices are EUR, excl. VAT.
 */

import { templates as siteTemplates } from "../../../../templates/registry";

export const BASE_PRICE = 300;
export const BASE_PAGES = 3;
export const EXTRA_PAGE_PRICE = 40;
export const ADDON_DISCOUNT_RATE = 0.1;
export const ADDON_DISCOUNT_THRESHOLD = 5;

export const STORAGE_KEY = "services-quiz-state-v2";
export const LANG_KEY = "services-quiz-lang";

/** @typedef {'about'|'booking'|'shop'|'blog'|'quiz'|'company'} SiteType */

export const siteTypes = [
  {
    id: "about",
    labelKey: "type.about.label",
    blurbKey: "type.about.blurb",
    presets: [],
  },
  {
    id: "booking",
    labelKey: "type.booking.label",
    blurbKey: "type.booking.blurb",
    presets: [{ id: "booking", qty: 1 }],
    recommendPlan: "standard",
  },
  {
    id: "shop",
    labelKey: "type.shop.label",
    blurbKey: "type.shop.blurb",
    presets: [
      { id: "catalog", qty: 1 },
      { id: "shopPayment", qty: 1 },
    ],
    recommendPlan: "standard",
    from: true,
  },
  {
    id: "blog",
    labelKey: "type.blog.label",
    blurbKey: "type.blog.blurb",
    presets: [{ id: "blog", qty: 1 }],
  },
  {
    id: "quiz",
    labelKey: "type.quiz.label",
    blurbKey: "type.quiz.blurb",
    presets: [{ id: "quiz", qty: 1 }],
  },
  {
    id: "company",
    labelKey: "type.company.label",
    blurbKey: "type.company.blurb",
    presets: [{ id: "extraPage", qty: 2 }],
  },
];

export const designOptions = [
  {
    id: "template",
    labelKey: "design.template.label",
    blurbKey: "design.template.blurb",
    price: 0,
  },
  {
    id: "scratch",
    labelKey: "design.scratch.label",
    blurbKey: "design.scratch.blurb",
    price: 50,
  },
];

/** Quiz picks mirror /templates — keep ids = slugs so briefs and previews stay in sync. */
export const templates = siteTemplates.map((tpl) => ({
  id: tpl.slug,
  slug: tpl.slug,
  name: tpl.name,
  blurb: tpl.blurb,
  previewColor: tpl.previewColor,
}));

/**
 * Module catalog.
 * kind: 'fixed' | 'perUnit' | 'from'
 * requires: all must be present
 * requiresAny: at least one
 */
export const modules = [
  // Design / animation
  { id: "animLight", category: "design", labelKey: "mod.animLight", price: 50, kind: "fixed" },
  { id: "animMedium", category: "design", labelKey: "mod.animMedium", price: 120, kind: "fixed" },
  { id: "animComplex", category: "design", labelKey: "mod.animComplex", price: 250, kind: "from" },

  // Content
  {
    id: "extraPage",
    category: "content",
    labelKey: "mod.extraPage",
    price: 40,
    kind: "perUnit",
    unitKey: "unit.page",
    max: 20,
  },
  { id: "blog", category: "content", labelKey: "mod.blog", price: 120, kind: "fixed" },
  {
    id: "extraLanguage",
    category: "content",
    labelKey: "mod.extraLanguage",
    price: 80,
    kind: "perUnit",
    unitKey: "unit.language",
    max: 5,
  },
  {
    id: "aiTools",
    category: "content",
    labelKey: "mod.aiTools",
    price: 120,
    kind: "fixed",
    requires: ["extraLanguage"],
  },

  // Admin
  { id: "fullAdmin", category: "admin", labelKey: "mod.fullAdmin", price: 200, kind: "fixed" },
  {
    id: "roles",
    category: "admin",
    labelKey: "mod.roles",
    price: 80,
    kind: "fixed",
    requires: ["fullAdmin"],
  },

  // Conversion
  { id: "booking", category: "conversion", labelKey: "mod.booking", price: 250, kind: "fixed" },
  {
    id: "deposit",
    category: "conversion",
    labelKey: "mod.deposit",
    price: 80,
    kind: "fixed",
    requires: ["booking"],
  },
  {
    id: "quiz",
    category: "conversion",
    labelKey: "mod.quiz",
    price: 80,
    kind: "perUnit",
    unitKey: "unit.each",
    max: 5,
  },
  {
    id: "newsletter",
    category: "conversion",
    labelKey: "mod.newsletter",
    price: 100,
    kind: "fixed",
  },
  {
    id: "funnels",
    category: "conversion",
    labelKey: "mod.funnels",
    price: 150,
    kind: "fixed",
    requires: ["newsletter"],
  },
  {
    id: "catalog",
    category: "conversion",
    labelKey: "mod.catalog",
    price: 500,
    kind: "from",
  },
  {
    id: "shopPayment",
    category: "conversion",
    labelKey: "mod.shopPayment",
    price: 150,
    kind: "fixed",
    requires: ["catalog"],
  },

  // Integrations
  {
    id: "googleReviews",
    category: "integrations",
    labelKey: "mod.googleReviews",
    price: 60,
    kind: "fixed",
    blurbKey: "mod.googleReviews.blurb",
  },
  {
    id: "instagram",
    category: "integrations",
    labelKey: "mod.instagram",
    price: 60,
    kind: "fixed",
    blurbKey: "mod.instagram.blurb",
  },
  {
    id: "businessProfile",
    category: "integrations",
    labelKey: "mod.businessProfile",
    price: 60,
    kind: "fixed",
    blurbKey: "mod.businessProfile.blurb",
  },
  {
    id: "whatsappButton",
    category: "integrations",
    labelKey: "mod.whatsappButton",
    price: 40,
    kind: "fixed",
    blurbKey: "mod.whatsappButton.blurb",
  },
  {
    id: "leadAlerts",
    category: "integrations",
    labelKey: "mod.leadAlerts",
    price: 60,
    kind: "fixed",
    blurbKey: "mod.leadAlerts.blurb",
  },
  {
    id: "calendarSync",
    category: "integrations",
    labelKey: "mod.calendarSync",
    price: 60,
    kind: "fixed",
    requires: ["booking"],
  },
  {
    id: "reminders",
    category: "integrations",
    labelKey: "mod.reminders",
    price: 100,
    kind: "fixed",
    requires: ["booking"],
  },
  {
    id: "leadsToSheets",
    category: "integrations",
    labelKey: "mod.leadsToSheets",
    price: 40,
    kind: "fixed",
  },
  {
    id: "crm",
    category: "integrations",
    labelKey: "mod.crm",
    price: 80,
    kind: "perUnit",
    unitKey: "unit.integration",
    max: 3,
  },
  {
    id: "metaPixel",
    category: "integrations",
    labelKey: "mod.metaPixel",
    price: 60,
    kind: "fixed",
  },
  {
    id: "dashboard",
    category: "integrations",
    labelKey: "mod.dashboard",
    price: 100,
    kind: "fixed",
  },
  {
    id: "pricesFromSheets",
    category: "integrations",
    labelKey: "mod.pricesFromSheets",
    price: 60,
    kind: "fixed",
  },
  {
    id: "multiBranchMap",
    category: "integrations",
    labelKey: "mod.multiBranchMap",
    price: 40,
    kind: "fixed",
  },

  // SEO
  { id: "seoAdvanced", category: "seo", labelKey: "mod.seoAdvanced", price: 150, kind: "fixed" },
  { id: "seoLocal", category: "seo", labelKey: "mod.seoLocal", price: 80, kind: "fixed" },

  // Other
  { id: "training", category: "other", labelKey: "mod.training", price: 40, kind: "fixed" },
];

export const moduleById = Object.fromEntries(modules.map((m) => [m.id, m]));

export const moduleCategories = [
  "design",
  "content",
  "admin",
  "conversion",
  "integrations",
  "seo",
  "other",
];

/** Recommended add-on ids per site type (step 4 block B). */
export const recommendedByType = {
  about: [
    "whatsappButton",
    "googleReviews",
    "businessProfile",
    "instagram",
    "leadAlerts",
  ],
  booking: ["calendarSync", "googleReviews", "reminders", "whatsappButton"],
  shop: ["newsletter", "metaPixel", "whatsappButton", "extraLanguage"],
  blog: ["newsletter", "extraLanguage", "seoAdvanced", "fullAdmin"],
  quiz: ["newsletter", "leadAlerts", "leadsToSheets", "funnels"],
  company: ["extraLanguage", "seoAdvanced", "fullAdmin", "googleReviews"],
};

export const subscriptionHours = [
  { id: "h0", labelKey: "plan.hours.0", price: 0, hours: 0 },
  { id: "h1", labelKey: "plan.hours.1", price: 35, hours: 1 },
  { id: "h3", labelKey: "plan.hours.3", price: 95, hours: 3 },
  { id: "h6", labelKey: "plan.hours.6", price: 180, hours: 6 },
];

export const subscriptionReports = [
  { id: "r0", labelKey: "plan.report.none", price: 0 },
  { id: "r1", labelKey: "plan.report.basic", price: 25 },
  { id: "r2", labelKey: "plan.report.analysis", price: 60 },
];

export const subscriptionResponse = [
  { id: "d3", labelKey: "plan.response.3days", price: 0 },
  { id: "d1", labelKey: "plan.response.nextDay", price: 10 },
  { id: "d0", labelKey: "plan.response.sameDay", price: 30 },
];

export const SUBSCRIPTION_BASE = 19;

export const planPresets = [
  {
    id: "essential",
    labelKey: "plan.essential",
    hours: "h0",
    report: "r0",
    response: "d3",
  },
  {
    id: "standard",
    labelKey: "plan.standard",
    hours: "h1",
    report: "r0",
    response: "d3",
    popular: true,
  },
  {
    id: "active",
    labelKey: "plan.active",
    hours: "h3",
    report: "r1",
    response: "d3",
  },
];

/** Shop product-count surcharge (step 2). */
export const shopProductTiers = [
  { id: "upto20", labelKey: "step2.shop.upto20", surcharge: 0 },
  { id: "20to100", labelKey: "step2.shop.20to100", surcharge: 200 },
  { id: "100plus", labelKey: "step2.shop.100plus", surcharge: 0, byQuote: true },
];

export const aboutSizes = [
  { id: "one", labelKey: "step2.about.one", extraPages: 0 },
  { id: "three", labelKey: "step2.about.three", extraPages: 0 },
  { id: "five", labelKey: "step2.about.five", extraPages: 2 },
  { id: "gallery", labelKey: "step2.about.gallery", extraPages: 0, tag: "portfolio" },
];

export function createInitialState() {
  return {
    type: null,
    typeAnswers: {},
    design: "template",
    templateId: null,
    modules: {},
    plan: {
      preset: "essential",
      hours: "h0",
      report: "r0",
      response: "d3",
    },
    contact: {
      name: "",
      email: "",
      phone: "",
      url: "",
    },
    notes: "",
    step: 0,
  };
}

export function getModule(id) {
  return moduleById[id] ?? null;
}

export function moduleUnitPrice(mod) {
  return typeof mod.price === "number" ? mod.price : 0;
}

export function formatEuro(amount, { from = false } = {}) {
  const text = `€${Math.round(amount)}`;
  return from ? `from ${text}` : text;
}
