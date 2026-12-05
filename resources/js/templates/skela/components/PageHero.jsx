import { useEffect, useMemo, useState } from 'react';

function splitWords(text) {
    return String(text || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
}

export default function PageHero({ eyebrow, title, lede, image, alt, actions }) {
    const [ready, setReady] = useState(false);
    const [copy, setCopy] = useState(false);
    const titleWords = useMemo(() => splitWords(title), [title]);

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced) {
            setReady(true);
            setCopy(true);
            return undefined;
        }

        const t1 = window.setTimeout(() => setReady(true), 16);
        const t2 = window.setTimeout(() => setCopy(true), 80);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
        };
    }, [title, image]);

    const className = [
        'tpl-skela-page-hero',
        'tpl-skela-hero-dark',
        ready ? 'is-ready' : '',
        copy ? 'is-copy' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <section className={className}>
            <div className="tpl-skela-page-hero-media">
                <img src={image} alt={alt || ''} width={1800} height={1100} fetchpriority="high" />
            </div>
            <div className="tpl-skela-page-hero-copy">
                {eyebrow ? <p className="tpl-skela-eyebrow tpl-skela-hero-kicker">{eyebrow}</p> : null}

                <h1 aria-label={title}>
                    {titleWords.map((word, index) => (
                        <span key={`${word}-${index}`} className="tpl-skela-hero-word">
                            <span
                                className="tpl-skela-hero-word-inner"
                                style={{ '--hero-word': index }}
                            >
                                {word}
                            </span>
                            {index < titleWords.length - 1 ? ' ' : null}
                        </span>
                    ))}
                </h1>

                {lede ? <p className="tpl-skela-lede tpl-skela-hero-fade">{lede}</p> : null}

                {actions ? (
                    <div className="tpl-skela-actions tpl-skela-hero-ctas">{actions}</div>
                ) : null}
            </div>
        </section>
    );
}
