import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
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
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: '80px 0px 80px 0px' },
        );

        observer.observe(node);

        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120 && rect.bottom > -80) {
            setInView(true);
            observer.disconnect();
        }

        const fallback = window.setTimeout(() => setInView(true), 1200);

        return () => {
            observer.disconnect();
            window.clearTimeout(fallback);
        };
    }, []);

    return (
        <Tag
            ref={ref}
            className={`tpl-wagz-reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </Tag>
    );
}
