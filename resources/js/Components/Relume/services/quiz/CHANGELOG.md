# Services quiz changelog

## Adaptive estimate quiz (data-driven)

### What changed
- Replaced the previous 6-step package quiz with a **5-step adaptive flow**: Type → Details → Design → Add-ons → Plan & result.
- Removed the old standalone **Goal** step. Visitor intent is now an optional free-text field on the final step.
- All prices live in `quiz.config.js`. Card prices are **derived** (base + type presets), never hardcoded per type.
- Added pure `computeEstimate(state)` with Vitest acceptance tests (`npm test`).
- Discount is now **10% on optional step-4 add-ons only** (not presets, design, or step-2 adjustments), when 5+ distinct add-ons are selected.
- State persists in `localStorage` (`services-quiz-state-v2`); Back/refresh keep answers.
- Live total bar with expandable line-item breakdown; shows `from` when any quote-based line is present.
- Quiz-local i18n: English + Russian toggle (no site-wide i18n library).
- Analytics events: `step_view`, `option_select`, `estimate_sent` (via `dataLayer` / `gtag` when available).
- Dependency UX: disabled tiles with Needs + Add; prune dependents with Undo notice.
- Plan presets: Essential (€19), Standard (€54, most popular / recommended for booking & shop), Active (€139), plus Customize.

### New files
- `quiz/quiz.config.js`
- `quiz/computeEstimate.js`
- `quiz/computeEstimate.test.js`
- `quiz/i18n.js`
- `quiz/analytics.js`
- `quiz/useQuizState.js`
- `quiz/buildBrief.js`

### Intentionally not changed
- `ServicesOffer.jsx` / legacy `pricing.js` overview content above the quiz (prices there may still differ from the new catalog). Say if you want those synced.
- Contact form page (still receives prefilled estimate via `sessionStorage`).
- Global navbar / site chrome.

### How to verify
1. Open `/services#estimator`
2. `npm test` - all acceptance cases
3. Walk booking + deposit + scratch design → €680
4. Add 5 about integrations → €552 with discount
5. Switch EN/RU and confirm strings update
