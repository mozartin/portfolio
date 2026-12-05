import { useCallback, useEffect, useMemo, useState } from 'react';

const BASE = [
    { id: 1, x: 58, y: 14, size: 64, delay: 0 },
    { id: 2, x: 72, y: 28, size: 92, delay: 120 },
    { id: 3, x: 88, y: 16, size: 48, delay: 80 },
    { id: 4, x: 64, y: 46, size: 56, delay: 200 },
    { id: 5, x: 82, y: 52, size: 76, delay: 40 },
    { id: 6, x: 94, y: 38, size: 40, delay: 160 },
    { id: 7, x: 76, y: 68, size: 52, delay: 100 },
    { id: 8, x: 90, y: 72, size: 44, delay: 220 },
    { id: 9, x: 54, y: 32, size: 36, delay: 60 },
];

export default function HeroBubbles() {
    const [popped, setPopped] = useState(() => new Set());
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener?.('change', onChange);
        return () => mq.removeEventListener?.('change', onChange);
    }, []);

    const bubbles = useMemo(() => BASE, []);

    const pop = useCallback((id) => {
        setPopped((prev) => {
            const next = new Set(prev);
            next.add(id);
            return next;
        });
        window.setTimeout(() => {
            setPopped((prev) => {
                const next = new Set(prev);
                next.delete(id);
                return next;
            });
        }, 900);
    }, []);

    return (
        <div className="tpl-wagz-bubbles" aria-hidden={false}>
            <p className="tpl-wagz-bubbles-hint">Pop the bubbles</p>
            {bubbles.map((bubble) => {
                const isPopped = popped.has(bubble.id);
                return (
                    <button
                        key={bubble.id}
                        type="button"
                        className={`tpl-wagz-bubble${isPopped ? ' is-popped' : ''}${reduced ? ' is-static' : ''}`}
                        style={{
                            left: `${bubble.x}%`,
                            top: `${bubble.y}%`,
                            width: bubble.size,
                            height: bubble.size,
                            animationDelay: `${bubble.delay}ms`,
                        }}
                        aria-label="Pop bubble"
                        onClick={() => pop(bubble.id)}
                    />
                );
            })}
        </div>
    );
}
