/**
 * Lightweight analytics emitter for the services quiz.
 * Uses dataLayer / gtag when present; otherwise no-ops safely.
 */
export function trackQuiz(event, payload = {}) {
  const detail = { event, ...payload, ts: Date.now() };
  try {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: `quiz_${event}`, ...detail });
    if (typeof window.gtag === "function") {
      window.gtag("event", `quiz_${event}`, detail);
    }
    window.dispatchEvent(
      new CustomEvent("services-quiz", { detail })
    );
  } catch {
    // ignore
  }
}
