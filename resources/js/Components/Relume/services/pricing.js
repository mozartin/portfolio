/** Shared pricing for the services page and estimator. */

export const BASE_PRICE = 300;
export const EXTRA_PAGE_PRICE = 40;
export const BASE_PAGES = 3;

/**
 * Single-choice starting points for the estimator.
 * Each option has a clear starting price and pre-selects modules.
 */
export const startingPoints = [
  {
    id: "landing",
    label: "Landing page",
    detail: "One page, one action",
    price: 300,
    modules: [],
    design: "template",
    goal: "call",
  },
  {
    id: "card",
    label: "Business card site",
    detail: "Base · up to 3 pages",
    price: 300,
    modules: [],
    design: "template",
    goal: "learn",
    example: true,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    detail: "Work gallery on a template",
    price: 300,
    modules: [],
    design: "template",
    goal: "learn",
  },
  {
    id: "interactive",
    label: "Interactive site",
    detail: "Base + quiz, test, or calculator",
    price: 380,
    modules: ["quiz"],
    design: "template",
    goal: "test",
  },
  {
    id: "corporate",
    label: "Corporate site",
    detail: "Base + 2 extra pages",
    price: 380,
    modules: ["extra-page"],
    quantities: { "extra-page": 2 },
    design: "template",
    goal: "learn",
  },
  {
    id: "blog",
    label: "Blog / media",
    detail: "Base + blog",
    price: 420,
    modules: ["blog"],
    design: "template",
    goal: "learn",
  },
  {
    id: "booking",
    label: "Booking site",
    detail: "Base + appointments",
    price: 550,
    modules: ["booking"],
    design: "template",
    goal: "book",
  },
  {
    id: "salon",
    label: "Beauty salon",
    detail: "Booking + Google reviews + Instagram",
    price: 670,
    modules: ["booking", "google-reviews", "instagram"],
    design: "template",
    goal: "book",
    example: true,
  },
  {
    id: "expert",
    label: "Expert with a blog",
    detail: "Blog + language + newsletter + full admin + custom design",
    price: 820,
    modules: ["blog", "i18n", "newsletter", "full-admin"],
    quantities: { i18n: 1 },
    design: "custom",
    goal: "learn",
    example: true,
  },
  {
    id: "shop",
    label: "Online shop",
    detail: "Catalog, cart & payment",
    // Must match live total: base €300 + catalog from €500 + payment €150
    price: { from: 950 },
    modules: ["catalog", "payment"],
    design: "template",
    goal: "buy",
    example: true,
  },
];

/** Featured builds for the services overview. */
export const bundles = startingPoints.filter((point) => point.example);

export const visitorGoals = [
  { id: "call", label: "Call or message you" },
  { id: "book", label: "Book an appointment" },
  { id: "buy", label: "Buy a product" },
  { id: "test", label: "Take a quiz or calculate something" },
  { id: "learn", label: "Learn about you and trust you" },
];

export const designPaths = [
  {
    id: "template",
    label: "Template",
    price: 0,
    blurb: "Colors, fonts, logo, and content adapted to your brand. Included in the base.",
  },
  {
    id: "custom",
    label: "Design from scratch",
    price: 50,
    blurb: "Custom look after a filled brief. Longer timeline (about 4–6 weeks).",
  },
];

/** One-time modules. price can be a number or { from: number }. */
export const modules = [
  {
    id: "anim-light",
    category: "Design",
    label: "Light animations",
    price: 50,
  },
  {
    id: "anim-medium",
    category: "Design",
    label: "Medium animations",
    price: 120,
  },
  {
    id: "extra-page",
    category: "Content",
    label: "Extra page",
    price: 40,
    unit: "per page",
    quantity: true,
    max: 10,
  },
  {
    id: "blog",
    category: "Content",
    label: "Blog",
    price: 120,
  },
  {
    id: "i18n",
    category: "Content",
    label: "Extra language",
    price: 50,
    unit: "per language",
    quantity: true,
    max: 5,
  },
  {
    id: "full-admin",
    category: "Admin",
    label: "Full admin (non-technical friendly)",
    price: 200,
  },
  {
    id: "roles",
    category: "Admin",
    label: "Roles & access rights",
    price: 80,
  },
  {
    id: "ai-content",
    category: "Admin",
    label: "AI translation & content tools",
    price: 120,
    requires: ["i18n"],
    blurb: "Generate and translate content inside the admin. Needs an extra language.",
  },
  {
    id: "booking",
    category: "Conversion",
    label: "Booking & appointments",
    price: 250,
  },
  {
    id: "payment",
    category: "Conversion",
    label: "Online payment (iDEAL, cards)",
    price: 150,
    requiresAny: ["booking", "catalog"],
  },
  {
    id: "catalog",
    category: "Conversion",
    label: "Catalog & cart (up to 20 products)",
    price: { from: 500 },
  },
  {
    id: "quiz",
    category: "Conversion",
    label: "Quiz, test, or calculator",
    price: 80,
    unit: "each",
    quantity: true,
    max: 5,
  },
  {
    id: "newsletter",
    category: "Conversion",
    label: "Newsletter signup & integration",
    price: 100,
  },
  {
    id: "funnels",
    category: "Conversion",
    label: "Autofunnels & segmentation",
    price: 150,
    requires: ["newsletter"],
  },
  {
    id: "whatsapp-chat",
    category: "Integrations",
    label: "WhatsApp chat button",
    price: 40,
    blurb:
      "The most natural way to message a business in the Netherlands - usually done in about an hour.",
  },
  {
    id: "google-reviews",
    category: "Integrations",
    label: "Google Maps reviews & rating",
    price: 60,
    blurb: "A key trust signal for local businesses.",
  },
  {
    id: "gbp-hours",
    category: "Integrations",
    label: "Hours & address from Google Business",
    price: 60,
    blurb: "Update once in Google Business Profile - the site stays in sync.",
  },
  {
    id: "instagram",
    category: "Integrations",
    label: "Instagram feed",
    price: 60,
    blurb: "Keeps the site looking alive without manual updates.",
  },
  {
    id: "telegram-leads",
    category: "Integrations",
    label: "New lead alerts in Telegram",
    price: 60,
    blurb: "See form submissions right away so leads don’t go cold.",
  },
];

export const moduleCategories = [
  "Design",
  "Content",
  "Admin",
  "Conversion",
  "Integrations",
];

export const baseIncludes = [
  "Site up to 3 pages on a chosen template, adapted to your brand",
  "Responsive layout for phone, tablet, and desktop",
  "Contact form with auto-reply",
  "Simple admin for texts and photos",
  "Basic SEO, analytics (GA4 or Plausible), form goal",
  "Deploy, SSL, and 1 round of revisions",
];

export const subscriptionBase = 19;

export const subscriptionHours = [
  { id: "h0", label: "No edit hours", price: 0 },
  { id: "h1", label: "1 hour / month", price: 35 },
  { id: "h3", label: "3 hours / month", price: 95 },
  { id: "h6", label: "6 hours / month", price: 180 },
];

export const subscriptionReports = [
  { id: "r0", label: "No activity report", price: 0 },
  { id: "r1", label: "Monthly report", price: 25 },
  { id: "r2", label: "Report with insights", price: 60 },
];

export const subscriptionResponse = [
  { id: "d3", label: "Within 3 days", price: 0 },
  { id: "d1", label: "Next day", price: 10 },
  { id: "d0", label: "Same day", price: 30 },
];

export const MODULE_BUNDLE_DISCOUNT = 0.1;
export const MODULE_BUNDLE_THRESHOLD = 5;

export function moduleUnitPrice(mod) {
  if (typeof mod.price === "number") return mod.price;
  return mod.price.from;
}

export function isFromPrice(mod) {
  return typeof mod.price === "object" && mod.price !== null && "from" in mod.price;
}

export function formatEuro(amount, { from = false } = {}) {
  const rounded = Math.round(amount);
  const text = `€${rounded}`;
  return from ? `from ${text}` : text;
}

/**
 * @param {{ design: string, selected: Record<string, number>, hours: string, report: string, response: string }} state
 */
export function calculateTotals(state) {
  const design = designPaths.find((d) => d.id === state.design) ?? designPaths[0];
  let modulesSubtotal = 0;
  let moduleCount = 0;
  let hasFrom = false;
  const lines = [];

  if (design.price > 0) {
    lines.push({ label: design.label, amount: design.price });
  }

  for (const mod of modules) {
    const qty = state.selected[mod.id] ?? 0;
    if (!qty) continue;
    const unit = moduleUnitPrice(mod);
    const amount = unit * qty;
    modulesSubtotal += amount;
    moduleCount += qty;
    if (isFromPrice(mod)) hasFrom = true;
    lines.push({
      label: mod.quantity && qty > 1 ? `${mod.label} × ${qty}` : mod.label,
      amount,
      from: isFromPrice(mod),
    });
  }

  let discount = 0;
  if (moduleCount >= MODULE_BUNDLE_THRESHOLD) {
    discount = Math.round(modulesSubtotal * MODULE_BUNDLE_DISCOUNT);
  }

  const buildTotal = BASE_PRICE + design.price + modulesSubtotal - discount;

  const hours = subscriptionHours.find((h) => h.id === state.hours) ?? subscriptionHours[0];
  const report =
    subscriptionReports.find((r) => r.id === state.report) ?? subscriptionReports[0];
  const response =
    subscriptionResponse.find((r) => r.id === state.response) ?? subscriptionResponse[0];

  const monthly = subscriptionBase + hours.price + report.price + response.price;

  return {
    base: BASE_PRICE,
    modulesSubtotal,
    discount,
    buildTotal,
    monthly,
    hasFrom,
    lines,
    hours,
    report,
    response,
  };
}

export function moduleEnabled(mod, selected) {
  if (mod.requires?.length) {
    return mod.requires.every((id) => (selected[id] ?? 0) > 0);
  }
  if (mod.requiresAny?.length) {
    return mod.requiresAny.some((id) => (selected[id] ?? 0) > 0);
  }
  return true;
}
