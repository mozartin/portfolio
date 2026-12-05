import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { composeRitual, content, formatEur } from '../content';

const empty = { type: '', concern: '', sensitivity: '', goal: '' };

export default function SkinQuiz({ onNavigate }) {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState(empty);
    const [submitted, setSubmitted] = useState(false);

    const steps = content.ritual.steps;
    const current = steps[step];
    const answerKey = current.id;
    const selected = answers[answerKey];
    const complete = Object.values(answers).every(Boolean);

    const ritual = useMemo(() => {
        if (!submitted || !complete) return null;
        return composeRitual(answers);
    }, [submitted, complete, answers]);

    const selectOption = (id) => {
        setAnswers((prev) => ({ ...prev, [answerKey]: id }));
        setSubmitted(false);
    };

    const goNext = () => {
        if (!selected) return;
        if (step < steps.length - 1) {
            setStep((s) => s + 1);
            return;
        }
        setSubmitted(true);
    };

    const goBack = () => {
        setSubmitted(false);
        setStep((s) => Math.max(0, s - 1));
    };

    const reset = () => {
        setAnswers(empty);
        setStep(0);
        setSubmitted(false);
    };

    return (
        <div className="tpl-eclat-quiz">
            <div className="tpl-eclat-quiz-panel">
                <div className="tpl-eclat-quiz-progress" aria-hidden>
                    {steps.map((s, index) => (
                        <span
                            key={s.id}
                            className={
                                index < step || submitted
                                    ? 'is-done'
                                    : index === step
                                      ? 'is-current'
                                      : undefined
                            }
                        >
                            <i />
                        </span>
                    ))}
                </div>

                {!submitted ? (
                    <>
                        <p className="tpl-eclat-eyebrow">
                            Step {step + 1} of {steps.length}
                        </p>
                        <h2 className="tpl-eclat-quiz-question">{current.question}</h2>
                        <p className="tpl-eclat-quiz-hint">{current.hint}</p>
                        <div className="tpl-eclat-quiz-options" role="listbox" aria-label={current.question}>
                            {current.options.map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    role="option"
                                    aria-selected={selected === option.id}
                                    className={`tpl-eclat-quiz-option${selected === option.id ? ' is-selected' : ''}`}
                                    onClick={() => selectOption(option.id)}
                                >
                                    <span>
                                        <strong>{option.label}</strong>
                                        <span>{option.detail}</span>
                                    </span>
                                    {selected === option.id ? (
                                        <Check size={18} strokeWidth={2} aria-hidden />
                                    ) : null}
                                </button>
                            ))}
                        </div>
                        <div className="tpl-eclat-quiz-nav">
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-secondary"
                                onClick={goBack}
                                disabled={step === 0}
                            >
                                <ArrowLeft size={18} strokeWidth={1.75} aria-hidden />
                                Back
                            </button>
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-primary"
                                onClick={goNext}
                                disabled={!selected}
                            >
                                {step === steps.length - 1 ? 'Reveal ritual' : 'Continue'}
                                <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <p className="tpl-eclat-eyebrow">Your answers</p>
                        <h2 className="tpl-eclat-quiz-question">Ritual card ready.</h2>
                        <p className="tpl-eclat-quiz-hint">
                            Review the card beside this panel — or book the recommended treatment now.
                        </p>
                        <div className="tpl-eclat-actions">
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-primary"
                                onClick={() =>
                                    onNavigate('/book', { service: ritual?.treatment?.id || 'consult' })
                                }
                            >
                                Book this ritual
                            </button>
                            <button type="button" className="tpl-eclat-btn tpl-eclat-btn-secondary" onClick={reset}>
                                Retake quiz
                            </button>
                        </div>
                    </>
                )}
            </div>

            <aside
                className={`tpl-eclat-ritual-card${ritual ? ' is-ready' : ''}`}
                aria-live="polite"
                aria-atomic="true"
            >
                {!ritual ? (
                    <p className="tpl-eclat-ritual-placeholder">
                        Your personalized ritual card will appear here — treatment, home care, frequency, and
                        from-price — once you finish the four questions.
                    </p>
                ) : (
                    <>
                        <p className="tpl-eclat-ritual-eyebrow">Your Skin Ritual</p>
                        <h3>{ritual.treatment.name}</h3>
                        <p className="tpl-eclat-ritual-rationale">{ritual.rationale}</p>
                        <div className="tpl-eclat-ritual-tags">
                            {Object.values(ritual.labels)
                                .filter(Boolean)
                                .map((label) => (
                                    <span key={label}>{label}</span>
                                ))}
                        </div>
                        <div className="tpl-eclat-ritual-block">
                            <h4>In clinic</h4>
                            <p>
                                {ritual.treatment.detail} · {ritual.treatment.duration} · Downtime:{' '}
                                {ritual.treatment.downtime}
                            </p>
                        </div>
                        <div className="tpl-eclat-ritual-block">
                            <h4>Home care</h4>
                            <ul className="tpl-eclat-ritual-home">
                                {ritual.home.map((item) => (
                                    <li key={`${item.step}-${item.name}`}>
                                        <em>{item.step}</em>
                                        <span>
                                            <strong>{item.name}</strong> — {item.note}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <dl className="tpl-eclat-ritual-meta">
                            <div>
                                <dt>Frequency</dt>
                                <dd>{ritual.frequency}</dd>
                            </div>
                            <div>
                                <dt>From</dt>
                                <dd>{formatEur(ritual.priceFrom)}</dd>
                            </div>
                        </dl>
                        <div className="tpl-eclat-actions">
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-gold"
                                onClick={() => onNavigate('/book', { service: ritual.treatment.id })}
                            >
                                Book {ritual.treatment.name}
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}
