import { useEffect, useRef, useState } from 'react';

export default function ResultCard({ item, delay = 0 }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setInView(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    window.setTimeout(() => setInView(true), delay);
                    observer.disconnect();
                }
            },
            { threshold: 0.35 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <article ref={ref} className="tpl-meridian-result-card">
            <span
                className={`tpl-meridian-stamp is-${item.stampTone}${inView ? ' is-in' : ''}`}
                aria-hidden
                style={inView ? { animationDelay: `${delay}ms` } : undefined}
            >
                {item.stamp}
            </span>
            <span className="year">{item.year}</span>
            <h3>{item.matter}</h3>
            <p>{item.detail}</p>
            <div className="tpl-meridian-result-value">{item.value}</div>
        </article>
    );
}
