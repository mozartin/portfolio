import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { content } from '../content';

const StarContext = createContext(null);
const STORAGE_KEY = 'pixie-stars-v1';
const TOTAL = 5;

export function StarProvider({ children, onNavigate }) {
    const [found, setFound] = useState(() => {
        if (typeof window === 'undefined') return [];
        try {
            const raw = window.sessionStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });
    const [celebrate, setCelebrate] = useState(false);

    useEffect(() => {
        try {
            window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
        } catch {
            // ignore
        }
    }, [found]);

    const collect = useCallback((id) => {
        setFound((prev) => {
            if (prev.includes(id)) return prev;
            const next = [...prev, id];
            if (next.length >= TOTAL) {
                setCelebrate(true);
            }
            return next;
        });
    }, []);

    const value = useMemo(
        () => ({
            found,
            total: TOTAL,
            collect,
            complete: found.length >= TOTAL,
            celebrate,
            setCelebrate,
            onNavigate,
            coupon: content.home.stars.couponCode,
        }),
        [found, collect, celebrate, onNavigate],
    );

    return <StarContext.Provider value={value}>{children}</StarContext.Provider>;
}

export function useStars() {
    return useContext(StarContext);
}

export function HiddenStar({ id, className = '' }) {
    const ctx = useStars();
    if (!ctx) return null;
    const collected = ctx.found.includes(id);

    return (
        <button
            type="button"
            className={`tpl-pix-hidden-star${collected ? ' is-found' : ''}${className ? ` ${className}` : ''}`}
            aria-label={collected ? 'Star already collected' : 'Collect a hidden star'}
            disabled={collected}
            onClick={() => ctx.collect(id)}
        >
            <Star size={22} strokeWidth={2.2} fill={collected ? 'currentColor' : 'none'} />
        </button>
    );
}

export function StarMeter() {
    const ctx = useStars();
    if (!ctx) return null;
    const { found, total, complete, celebrate, setCelebrate, onNavigate, coupon } = ctx;
    const pct = Math.round((found.length / total) * 100);
    const copy = content.home.stars;

    return (
        <aside className={`tpl-pix-star-meter${complete ? ' is-complete' : ''}`} aria-live="polite">
            <div className="tpl-pix-star-meter-head">
                <Star size={20} strokeWidth={2.4} fill="currentColor" aria-hidden />
                <div>
                    <p className="tpl-pix-eyebrow">{copy.title}</p>
                    <p className="tpl-pix-star-meter-lede">{copy.lede}</p>
                </div>
            </div>
            <div
                className="tpl-pix-star-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={found.length}
                aria-label={copy.meterLabel}
            >
                <span style={{ width: `${pct}%` }} />
            </div>
            <p className="tpl-pix-star-count">
                {found.length} / {total} stars
            </p>
            {complete ? (
                <div className="tpl-pix-coupon">
                    <p className="tpl-pix-coupon-title">{copy.doneTitle}</p>
                    <p>{copy.doneBody}</p>
                    <code className="tpl-pix-coupon-code">{coupon}</code>
                    <p className="tpl-pix-coupon-hint">{copy.couponHint}</p>
                    <button
                        type="button"
                        className="tpl-pix-btn tpl-pix-btn-primary"
                        onClick={() => onNavigate('/book', { coupon })}
                    >
                        {copy.cta}
                    </button>
                </div>
            ) : null}

            {celebrate ? (
                <div className="tpl-pix-star-toast" role="status">
                    <p>{copy.doneTitle}</p>
                    <button type="button" className="tpl-pix-btn tpl-pix-btn-ghost" onClick={() => setCelebrate(false)}>
                        Nice!
                    </button>
                </div>
            ) : null}
        </aside>
    );
}
