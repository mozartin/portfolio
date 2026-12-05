import { useEffect, useRef, useState } from 'react';

export default function RedactedText({ lines }) {
    const ref = useRef(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setRevealed(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setRevealed(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.35 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="tpl-meridian-redact-block">
            {lines.map((line, index) => (
                <p key={line.id} className="tpl-meridian-redact-line" tabIndex={0}>
                    {line.before}
                    <span
                        className={`tpl-meridian-redact-bar${revealed ? ' is-revealed' : ''}`}
                        style={{ '--redact-delay': `${index * 140}ms` }}
                    >
                        {line.reveal}
                    </span>
                    {line.after}
                </p>
            ))}
        </div>
    );
}
