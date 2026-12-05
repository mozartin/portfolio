import { useEffect, useRef, useState } from 'react';

function isNearViewport(node) {
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // Already on screen or just under the fold — play in the opening sequence
    return rect.top < vh * 0.94 && rect.bottom > 48;
}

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

        // Above-the-fold / already visible: cascade after page hero, still animated
        if (isNearViewport(node)) {
            const wait = Math.max(delay, 0) + 420;
            const timer = window.setTimeout(() => setInView(true), wait);
            return () => window.clearTimeout(timer);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <Tag
            ref={ref}
            className={`tpl-skela-reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </Tag>
    );
}
