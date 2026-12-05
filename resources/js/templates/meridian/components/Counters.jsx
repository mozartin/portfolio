import { useEffect, useRef, useState } from 'react';
import { content } from '../content';

function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener?.('change', onChange);
        return () => mq.removeEventListener?.('change', onChange);
    }, []);
    return reduced;
}

function Counter({ value, suffix = '', prefix = '', decimals = 0, active }) {
    const reduced = usePrefersReducedMotion();
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!active) return undefined;
        if (reduced) {
            setDisplay(value);
            return undefined;
        }

        let frame;
        const start = performance.now();
        const duration = 1100;

        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - (1 - t) ** 3;
            setDisplay(value * eased);
            if (t < 1) frame = requestAnimationFrame(tick);
            else setDisplay(value);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [active, value, reduced]);

    const formatted =
        decimals > 0 ? Number(display).toFixed(decimals) : Math.round(display).toLocaleString('en-NL');

    return (
        <span className="tpl-meridian-counter-value">
            {prefix}
            {formatted}
            {suffix}
        </span>
    );
}

export default function Counters() {
    const ref = useRef(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActive(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
        );
        observer.observe(node);

        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            setActive(true);
            observer.disconnect();
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="tpl-meridian-counters">
            {content.home.stats.map((stat) => (
                <div key={stat.id} className="tpl-meridian-counter">
                    <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        prefix={stat.prefix || ''}
                        decimals={stat.decimals || 0}
                        active={active}
                    />
                    <span className="tpl-meridian-counter-label">{stat.label}</span>
                </div>
            ))}
        </div>
    );
}
