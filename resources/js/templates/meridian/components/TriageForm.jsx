import { useMemo, useState } from 'react';
import { content } from '../content';

export default function TriageForm({ onNavigate }) {
    const steps = content.consult.triage.steps;
    const [stepIndex, setStepIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [done, setDone] = useState(false);

    const current = steps[stepIndex];
    const selected = answers[current?.id];

    const outcome = useMemo(() => {
        const total = Object.values(answers).reduce((sum, opt) => sum + (opt?.weight || 0), 0);
        if (total >= 10) return content.consult.triage.outcomes.strong;
        if (total >= 7) return content.consult.triage.outcomes.likely;
        return content.consult.triage.outcomes.early;
    }, [answers]);

    const selectOption = (option) => {
        setAnswers((prev) => ({ ...prev, [current.id]: option }));
    };

    const goNext = () => {
        if (!selected) return;
        if (stepIndex >= steps.length - 1) {
            setDone(true);
            return;
        }
        setStepIndex((i) => i + 1);
    };

    const goBack = () => {
        if (done) {
            setDone(false);
            return;
        }
        setStepIndex((i) => Math.max(0, i - 1));
    };

    const reset = () => {
        setAnswers({});
        setStepIndex(0);
        setDone(false);
    };

    return (
        <div className="tpl-meridian-triage" aria-live="polite">
            <div className="tpl-meridian-triage-progress" aria-hidden>
                {steps.map((step, index) => {
                    const state =
                        done || index < stepIndex ? 'is-done' : index === stepIndex ? 'is-current' : '';
                    return (
                        <div key={step.id} className={`tpl-meridian-triage-dot ${state}`}>
                            <span />
                        </div>
                    );
                })}
            </div>

            {done ? (
                <div className="tpl-meridian-outcome">
                    <span className="tpl-meridian-outcome-badge">Next step</span>
                    <h3>{outcome.title}</h3>
                    <p>{outcome.body}</p>
                    <div className="tpl-meridian-actions">
                        <button
                            type="button"
                            className="tpl-meridian-btn tpl-meridian-btn-primary"
                            onClick={() => onNavigate('/consult')}
                        >
                            {outcome.cta}
                        </button>
                        <button
                            type="button"
                            className="tpl-meridian-btn tpl-meridian-btn-outline"
                            onClick={reset}
                        >
                            Run again
                        </button>
                    </div>
                </div>
            ) : (
                <div className="tpl-meridian-triage-body">
                    <p className="tpl-meridian-triage-step-label">
                        Step {stepIndex + 1} of {steps.length}
                    </p>
                    <h3>{current.question}</h3>
                    <div className="tpl-meridian-triage-options" role="radiogroup" aria-label={current.question}>
                        {current.options.map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                role="radio"
                                aria-checked={selected?.id === option.id}
                                className={`tpl-meridian-triage-option${
                                    selected?.id === option.id ? ' is-selected' : ''
                                }`}
                                onClick={() => selectOption(option)}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                    <div className="tpl-meridian-triage-nav">
                        <button
                            type="button"
                            className="tpl-meridian-btn tpl-meridian-btn-outline"
                            onClick={goBack}
                            disabled={stepIndex === 0}
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            className="tpl-meridian-btn tpl-meridian-btn-secondary"
                            onClick={goNext}
                            disabled={!selected}
                        >
                            {stepIndex === steps.length - 1 ? 'See next step' : 'Continue'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
