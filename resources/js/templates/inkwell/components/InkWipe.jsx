import { useEffect, useRef, useState } from 'react';

export default function InkWipe({ src, alt, caption, delay = 0, className = '' }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
            { threshold: 0.25 },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <figure
            ref={ref}
            className={`tpl-ink-wipe${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
        >
            <img src={src} alt={alt} loading="lazy" width={900} height={1125} />
            {caption ? <figcaption className="tpl-ink-wipe-caption">{caption}</figcaption> : null}
        </figure>
    );
}
