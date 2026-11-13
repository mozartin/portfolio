import { formatEuro, getModule, siteTypes, designOptions, aboutSizes, shopProductTiers, planPresets, subscriptionHours, subscriptionReports, subscriptionResponse, templates } from "./quiz.config";
import { computeEstimate } from "./computeEstimate";
import { translate } from "./i18n";

export function buildEstimateBrief(state, lang = "en") {
  const t = (key, vars) => translate(lang, key, vars);
  const estimate = computeEstimate(state);
  const type = siteTypes.find((x) => x.id === state.type);
  const design = designOptions.find((d) => d.id === state.design);

  const lines = [
    "Hi Olena - I used the services estimator.",
    "",
    `Type: ${type ? t(type.labelKey) : "-"}`,
  ];

  const a = state.typeAnswers ?? {};
  if (state.type === "about" && a.size) {
    const size = aboutSizes.find((s) => s.id === a.size);
    lines.push(`Size: ${size ? t(size.labelKey) : a.size}`);
    if (size?.tag) lines.push(`Tag: ${size.tag}`);
  }
  if (state.type === "booking") {
    lines.push(`Deposit: ${a.deposit ? "yes" : "no"}`);
  }
  if (state.type === "shop" && a.products) {
    const tier = shopProductTiers.find((s) => s.id === a.products);
    lines.push(`Products: ${tier ? t(tier.labelKey) : a.products}`);
  }
  if (state.type === "blog") {
    lines.push(`Publishes regularly: ${a.regular ? "yes" : "no"}`);
  }
  if (state.type === "quiz") {
    lines.push(`Quizzes/calculators: ${a.quizCount ?? 1}`);
  }
  if (state.type === "company") {
    lines.push(`Pages: ${a.pages ?? 5}`);
  }

  lines.push(`Design: ${design ? t(design.labelKey) : state.design}`);
  if (state.design === "template" && state.templateId) {
    const picked = templates.find((tpl) => tpl.id === state.templateId);
    lines.push(`Template: ${picked?.name ?? state.templateId}`);
  }

  const locked = estimate.locked;
  const lockedIds = Object.keys(locked).filter((id) => locked[id] > 0);
  if (lockedIds.length) {
    lines.push("Included:");
    for (const id of lockedIds) {
      const mod = getModule(id);
      const qty = locked[id];
      lines.push(
        `• ${mod ? t(mod.labelKey) : id}${qty > 1 ? ` × ${qty}` : ""}`
      );
    }
  }

  const addonLines = estimate.lines.filter((l) => l.group === "addon");
  if (addonLines.length) {
    lines.push("Add-ons:");
    for (const line of addonLines) {
      lines.push(
        `• ${t(line.labelKey)}${line.qty > 1 ? ` × ${line.qty}` : ""}: ${formatEuro(line.amount, { from: line.from })}`
      );
    }
  }

  if (estimate.discount) {
    lines.push(`Discount (-10%): -${formatEuro(estimate.discount)}`);
  }

  const from = estimate.flags.includes("from");
  lines.push(
    `Build total: ${formatEuro(estimate.build, { from })}`
  );

  const plan = estimate.planResolved;
  const hours = subscriptionHours.find((h) => h.id === plan.hours);
  const report = subscriptionReports.find((r) => r.id === plan.report);
  const response = subscriptionResponse.find((r) => r.id === plan.response);
  const preset = planPresets.find((p) => p.id === state.plan?.preset);

  lines.push(
    `Monthly plan: ${formatEuro(estimate.subscription)}/mo` +
      (preset && state.plan?.preset !== "custom"
        ? ` (${t(preset.labelKey)})`
        : "") +
      ` - ${hours ? t(hours.labelKey) : ""}, ${report ? t(report.labelKey) : ""}, ${response ? t(response.labelKey) : ""}`
  );

  if (state.notes?.trim()) {
    lines.push("", `Visitor should: ${state.notes.trim()}`);
  }

  const c = state.contact ?? {};
  if (c.name || c.email || c.phone || c.url) {
    lines.push("", "Contact:");
    if (c.name) lines.push(`Name: ${c.name}`);
    if (c.email) lines.push(`Email: ${c.email}`);
    if (c.phone) lines.push(`Phone/WhatsApp: ${c.phone}`);
    if (c.url) lines.push(`URL: ${c.url}`);
  }

  lines.push("", "I'd like to talk about this setup.");
  return lines.join("\n");
}
