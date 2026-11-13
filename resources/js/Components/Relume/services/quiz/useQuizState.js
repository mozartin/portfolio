import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LANG_KEY,
  STORAGE_KEY,
  createInitialState,
  planPresets,
  siteTypes,
} from "./quiz.config";
import {
  applyPlanPreset,
  computeEstimate,
  pruneDependents,
  resolveDependencies,
} from "./computeEstimate";
import { trackQuiz } from "./analytics";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function readLang() {
  try {
    return localStorage.getItem(LANG_KEY) || "en";
  } catch {
    return "en";
  }
}

export function useQuizState() {
  const [state, setState] = useState(() => {
    if (typeof window === "undefined") return createInitialState();
    const saved = readStorage(STORAGE_KEY, null);
    return saved ? { ...createInitialState(), ...saved } : createInitialState();
  });
  const [lang, setLangState] = useState(() =>
    typeof window === "undefined" ? "en" : readLang()
  );
  const [notice, setNotice] = useState(null);
  const [undoSnapshot, setUndoSnapshot] = useState(null);

  useEffect(() => {
    writeStorage(STORAGE_KEY, state);
  }, [state]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const estimate = useMemo(() => computeEstimate(state), [state]);

  const setStep = useCallback((step) => {
    setState((s) => ({ ...s, step }));
    trackQuiz("step_view", { step });
  }, []);

  const patch = useCallback((partial) => {
    setState((s) => ({ ...s, ...partial }));
  }, []);

  const selectType = useCallback((typeId) => {
    const type = siteTypes.find((t) => t.id === typeId);
    const defaults = {};
    if (typeId === "about") defaults.size = "three";
    if (typeId === "booking") defaults.deposit = false;
    if (typeId === "shop") defaults.products = "upto20";
    if (typeId === "blog") defaults.regular = true;
    if (typeId === "quiz") defaults.quizCount = 1;
    if (typeId === "company") defaults.pages = 5;

    let plan = { preset: "essential", hours: "h0", report: "r0", response: "d3" };
    if (type?.recommendPlan) {
      plan = applyPlanPreset(type.recommendPlan) ?? plan;
    }

    setState((s) => ({
      ...s,
      type: typeId,
      typeAnswers: defaults,
      modules: {},
      plan,
      design: s.design || "template",
    }));
    trackQuiz("option_select", { field: "type", value: typeId });
  }, []);

  const setTypeAnswer = useCallback((key, value) => {
    setState((s) => ({
      ...s,
      typeAnswers: { ...s.typeAnswers, [key]: value },
    }));
    trackQuiz("option_select", { field: `typeAnswer.${key}`, value });
  }, []);

  const setDesign = useCallback((design) => {
    setState((s) => ({
      ...s,
      design,
      templateId: design === "scratch" ? null : s.templateId,
    }));
    trackQuiz("option_select", { field: "design", value: design });
  }, []);

  const setTemplate = useCallback((templateId) => {
    setState((s) => ({ ...s, templateId, design: "template" }));
    trackQuiz("option_select", { field: "template", value: templateId });
  }, []);

  const setModuleQty = useCallback((id, qty, { autoDeps = true } = {}) => {
    setState((s) => {
      const prevModules = { ...(s.modules ?? {}) };
      const snapshot = { modules: { ...prevModules } };
      let nextQty = Math.max(0, qty);
      let next = { ...prevModules, [id]: nextQty };

      if (nextQty > 0 && autoDeps) {
        next = resolveDependencies(next);
      }

      if (nextQty === 0) {
        const pruned = pruneDependents(next);
        next = pruned.modules;
        if (pruned.removed.length) {
          setUndoSnapshot(snapshot);
          setNotice({ removed: pruned.removed });
        }
      }

      return { ...s, modules: next };
    });
    trackQuiz("option_select", { field: "module", value: id, qty });
  }, []);

  const addModuleWithDeps = useCallback((id) => {
    setModuleQty(id, 1, { autoDeps: true });
  }, [setModuleQty]);

  const undoNotice = useCallback(() => {
    if (!undoSnapshot) return;
    setState((s) => ({ ...s, modules: undoSnapshot.modules }));
    setNotice(null);
    setUndoSnapshot(null);
  }, [undoSnapshot]);

  const dismissNotice = useCallback(() => {
    setNotice(null);
    setUndoSnapshot(null);
  }, []);

  const setPlanPreset = useCallback((presetId) => {
    const plan = applyPlanPreset(presetId);
    if (!plan) return;
    setState((s) => ({ ...s, plan }));
    trackQuiz("option_select", { field: "plan.preset", value: presetId });
  }, []);

  const setPlanCustom = useCallback((partial) => {
    setState((s) => ({
      ...s,
      plan: { ...s.plan, preset: "custom", ...partial },
    }));
  }, []);

  const setContact = useCallback((partial) => {
    setState((s) => ({
      ...s,
      contact: { ...s.contact, ...partial },
    }));
  }, []);

  const setNotes = useCallback((notes) => {
    setState((s) => ({ ...s, notes }));
  }, []);

  const reset = useCallback(() => {
    setState(createInitialState());
    setNotice(null);
    setUndoSnapshot(null);
  }, []);

  return {
    state,
    lang,
    setLang,
    estimate,
    notice,
    setStep,
    patch,
    selectType,
    setTypeAnswer,
    setDesign,
    setTemplate,
    setModuleQty,
    addModuleWithDeps,
    undoNotice,
    dismissNotice,
    setPlanPreset,
    setPlanCustom,
    setContact,
    setNotes,
    reset,
    planPresets,
  };
}
