import { useEffect, useRef, useState } from 'react';

export default function DarkroomImage({
    src,
    alt,
    className = '',
    width,
    height,
    eager = false,
    tag = 'Latent',
    developOnHover = true,
    developDelay = 0,
}) {
    const ref = useRef(null);
    const [developed, setDeveloped] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced) {
            setDeveloped(true);
            return undefined;
        }

        let timer = 0;
        const develop = () => {
            timer = window.setTimeout(() => setDeveloped(true), developDelay);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    develop();
                    observer.disconnect();
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -4% 0px' },
        );

        observer.observe(node);
        return () => {
            observer.disconnect();
            window.clearTimeout(timer);
        };
    }, [developDelay]);

    return (
        <div
            ref={ref}
            className={`tpl-lumen-darkroom${developed ? ' is-developed' : ''}${
                developOnHover ? '' : ' no-hover'
            }${className ? ` ${className}` : ''}`}
        >
            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                {...(eager ? { fetchpriority: 'high' } : {})}
            />
            {tag ? <span className="tpl-lumen-darkroom-tag">{tag}</span> : null}
        </div>
    );
}
