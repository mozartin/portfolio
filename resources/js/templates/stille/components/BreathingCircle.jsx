import { useEffect, useRef, useState } from 'react';
import { content } from '../content';

const PHASES = [
    { id: 'inhale', label: 'Inhale', ms: 4000 },
    { id: 'hold', label: 'Hold', ms: 4000 },
    { id: 'exhale', label: 'Exhale', ms: 4000 },
];

const TOTAL_MS = 60_000;

export default function BreathingCircle() {
    const [active, setActive] = useState(false);
    const [phase, setPhase] = useState(PHASES[0]);
    const [remaining, setRemaining] = useState(TOTAL_MS);
    const stateRef = useRef({ phaseIndex: 0, phaseAt: 0, startedAt: 0 });
    const raf = useRef(0);
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        if (!active) {
            cancelAnimationFrame(raf.current);
            return undefined;
        }

        const now = performance.now();
        stateRef.current = { phaseIndex: 0, phaseAt: now, startedAt: now };
        setPhase(PHASES[0]);
        setRemaining(TOTAL_MS);

        const tick = (t) => {
            const { startedAt, phaseAt, phaseIndex } = stateRef.current;
            const left = Math.max(0, TOTAL_MS - (t - startedAt));
            setRemaining(left);

            if (left <= 0) {
                setActive(false);
                setPhase(PHASES[0]);
                setRemaining(TOTAL_MS);
                return;
            }

            const current = PHASES[phaseIndex];
            if (t - phaseAt >= current.ms) {
                const nextIndex = (phaseIndex + 1) % PHASES.length;
                stateRef.current.phaseIndex = nextIndex;
                stateRef.current.phaseAt = t;
                setPhase(PHASES[nextIndex]);
            }

            raf.current = requestAnimationFrame(tick);
        };

        raf.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf.current);
    }, [active]);

    const seconds = Math.ceil(remaining / 1000);
    const ringClass = active ? ` is-${phase.id}` : '';

    return (
        <div className="tpl-stille-breath" aria-live="polite">
            <div className="tpl-stille-breath-stage">
                <div
                    className={`tpl-stille-breath-ring${ringClass}`}
                    style={reduced && active ? { transform: 'scale(0.9)', opacity: 0.7 } : undefined}
                    aria-hidden
                />
                <div className="tpl-stille-breath-core">
                    <div>
                        <p className="tpl-stille-breath-phase">{active ? phase.label : 'Breathe'}</p>
                        <p className="tpl-stille-breath-timer">
                            {active ? `${seconds}s` : '60 seconds'}
                        </p>
                    </div>
                </div>
            </div>

            <p className="tpl-stille-breath-hint">{content.home.breathHint}</p>

            <div className="tpl-stille-breath-controls">
                {!active ? (
                    <button
                        type="button"
                        className="tpl-stille-btn tpl-stille-btn-clay"
                        onClick={() => setActive(true)}
                    >
                        {content.home.breathLabel}
                    </button>
                ) : (
                    <button
                        type="button"
                        className="tpl-stille-btn tpl-stille-btn-secondary"
                        onClick={() => {
                            setActive(false);
                            setPhase(PHASES[0]);
                            setRemaining(TOTAL_MS);
                        }}
                    >
                        End early
                    </button>
                )}
            </div>
        </div>
    );
}
