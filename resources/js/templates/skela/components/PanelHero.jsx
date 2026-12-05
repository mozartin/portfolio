import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { content } from '../content';

const COLS = 6;
const ROWS = 3;
const CELL_STAGGER = 16;
const CELL_DURATION = 280;

function splitWords(text) {
    return text.trim().split(/\s+/);
}

export default function PanelHero({ onNavigate }) {
    const { home } = content;
    const [ready, setReady] = useState(false);
    const [lined, setLined] = useState(false);
    const [copy, setCopy] = useState(false);

    const titleWords = useMemo(() => splitWords(home.title), [home.title]);

    const cells = useMemo(() => {
        const list = [];
        for (let row = 0; row < ROWS; row += 1) {
            for (let col = 0; col < COLS; col += 1) {
                list.push({
                    id: `${row}-${col}`,
                    delay: (row * COLS + col) * CELL_STAGGER,
                    posX: (col / (COLS - 1)) * 100,
                    posY: (row / (ROWS - 1)) * 100,
                });
            }
        }
        return list;
    }, []);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setReady(true);
            setLined(true);
            setCopy(true);
            return undefined;
        }

        const gridDone = 8 + cells.length * CELL_STAGGER + CELL_DURATION * 0.2;
        const t1 = window.setTimeout(() => setReady(true), 8);
        const t2 = window.setTimeout(() => setLined(true), gridDone);
        const t3 = window.setTimeout(() => setCopy(true), gridDone + 20);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
            window.clearTimeout(t3);
        };
    }, [cells.length]);

    const className = [
        'tpl-skela-panel-hero',
        'tpl-skela-hero-dark',
        ready ? 'is-ready' : '',
        lined ? 'is-lined' : '',
        copy ? 'is-copy' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <section className={className} aria-label="Hero">
            <div className="tpl-skela-panel-grid" aria-hidden>
                {cells.map((cell) => (
                    <div
                        key={cell.id}
                        className="tpl-skela-panel-cell"
                        style={{
                            backgroundImage: `url(${home.heroImage})`,
                            backgroundPosition: `${cell.posX}% ${cell.posY}%`,
                            animationDelay: `${cell.delay}ms`,
                        }}
                    />
                ))}
            </div>
            <div className="tpl-skela-panel-shade" aria-hidden />
            <div className="tpl-skela-panel-mullions" aria-hidden>
                {[1, 2, 3, 4, 5].map((i) => (
                    <span
                        key={`v${i}`}
                        className="v"
                        style={{ left: `${(i / 6) * 100}%`, animationDelay: `${i * 16}ms` }}
                    />
                ))}
                {[1, 2].map((i) => (
                    <span
                        key={`h${i}`}
                        className="h"
                        style={{ top: `${(i / 3) * 100}%`, animationDelay: `${40 + i * 20}ms` }}
                    />
                ))}
            </div>
            <div className="tpl-skela-panel-copy">
                <p className="tpl-skela-eyebrow tpl-skela-hero-kicker">{home.eyebrow}</p>

                <h1 aria-label={home.title}>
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

                <p className="tpl-skela-lede tpl-skela-hero-fade">{home.lede}</p>

                <div className="tpl-skela-actions tpl-skela-hero-ctas">
                    <a
                        href={`#${content.ctaPath}`}
                        className="tpl-skela-btn tpl-skela-btn-primary"
                        style={{ '--hero-cta': 0 }}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(content.ctaPath);
                        }}
                    >
                        {home.primary}
                        <ArrowUpRight className="tpl-skela-btn-arrow" size={18} strokeWidth={2} />
                    </a>
                    <a
                        href="#/diensten"
                        className="tpl-skela-btn tpl-skela-btn-secondary"
                        style={{ '--hero-cta': 1 }}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/diensten');
                        }}
                    >
                        {home.secondary}
                    </a>
                </div>
            </div>
            <span className="sr-only">{home.heroAlt}</span>
        </section>
    );
}
