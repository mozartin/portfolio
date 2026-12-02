import { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';

const TOTAL = 10;
const STORAGE_KEY = 'bb-loyalty-stamps';

export default function LoyaltyCard() {
    const [stamps, setStamps] = useState(3);
    const [pulse, setPulse] = useState(null);
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved != null) {
                const n = Number.parseInt(saved, 10);
                if (!Number.isNaN(n) && n >= 0 && n <= TOTAL) setStamps(n);
            }
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, String(stamps));
        } catch {
            // ignore
        }
    }, [stamps]);

    const stamp = () => {
        if (stamps >= TOTAL) {
            setStamps(0);
            setPulse('reset');
            return;
        }
        const next = stamps + 1;
        setStamps(next);
        setPulse(next - 1);
        window.setTimeout(() => setPulse(null), reduced ? 0 : 700);
    };

    const filled = stamps >= TOTAL;

    return (
        <div className="tpl-bb-loyalty">
            <div className="tpl-bb-loyalty-card" aria-label={`Loyalty card with ${stamps} of ${TOTAL} stamps`}>
                <div className="tpl-bb-loyalty-head">
                    <p className="tpl-bb-eyebrow">Butter &amp; Bean</p>
                    <h3>Bean card</h3>
                    <p className="tpl-bb-loyalty-sub">
                        {filled ? 'Card complete — redeem your free coffee!' : `${stamps} / ${TOTAL} stamps`}
                    </p>
                </div>
                <div className="tpl-bb-loyalty-grid" role="list">
                    {Array.from({ length: TOTAL }, (_, i) => {
                        const isFilled = i < stamps;
                        const isAnimating = pulse === i;
                        return (
                            <div
                                key={i}
                                role="listitem"
                                className={`tpl-bb-stamp-slot${isFilled ? ' is-filled' : ''}${
                                    isAnimating ? ' is-stamping' : ''
                                }`}
                                aria-label={isFilled ? `Stamp ${i + 1} collected` : `Stamp ${i + 1} empty`}
                            >
                                {isFilled ? (
                                    <Coffee
                                        className="tpl-bb-stamp-icon"
                                        size={22}
                                        strokeWidth={2.25}
                                        aria-hidden
                                    />
                                ) : (
                                    <span className="tpl-bb-stamp-empty">{i + 1}</span>
                                )}
                            </div>
                        );
                    })}
                </div>
                <button
                    type="button"
                    className="tpl-bb-btn tpl-bb-btn-primary tpl-bb-btn-block"
                    onClick={stamp}
                >
                    {filled ? 'Redeem & reset card' : 'Stamp my card'}
                </button>
                <p className="tpl-bb-loyalty-note">Demo stamps save in this browser. Ask in-store for the real card.</p>
            </div>
        </div>
    );
}
