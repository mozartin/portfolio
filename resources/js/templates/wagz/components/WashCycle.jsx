import { useEffect, useRef, useState } from 'react';
import { content } from '../content';

const BUBBLES = [
    { id: 1, x: 8, y: 70, size: 88 },
    { id: 2, x: 22, y: 42, size: 56 },
    { id: 3, x: 38, y: 62, size: 110 },
    { id: 4, x: 52, y: 28, size: 64 },
    { id: 5, x: 64, y: 58, size: 92 },
    { id: 6, x: 78, y: 36, size: 48 },
    { id: 7, x: 88, y: 68, size: 72 },
    { id: 8, x: 14, y: 20, size: 40 },
    { id: 9, x: 46, y: 78, size: 52 },
    { id: 10, x: 72, y: 16, size: 60 },
];

export default function WashCycle() {
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [reduced, setReduced] = useState(false);
    const { wash } = content.home;

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener?.('change', onChange);
        return () => mq.removeEventListener?.('change', onChange);
    }, []);

    useEffect(() => {
        if (reduced) {
            setProgress(1);
            return undefined;
        }

        const onScroll = () => {
            const node = sectionRef.current;
            if (!node) return;
            const rect = node.getBoundingClientRect();
            const view = window.innerHeight || 800;
            const start = view * 0.85;
            const end = view * 0.15;
            const raw = (start - rect.top) / (start - end);
            setProgress(Math.min(1, Math.max(0, raw)));
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [reduced]);

    return (
        <section className="tpl-wagz-section tpl-wagz-wash" ref={sectionRef}>
            <div className="tpl-wagz-container">
                <div className="tpl-wagz-section-head is-center">
                    <p className="tpl-wagz-eyebrow">{wash.eyebrow}</p>
                    <h2>{wash.title}</h2>
                    <p className="tpl-wagz-lede">{wash.body}</p>
                </div>

                <div className="tpl-wagz-wash-stage" aria-label="Wash cycle animation">
                    <div
                        className="tpl-wagz-wash-photo"
                        style={{ opacity: 0.15 + progress * 0.85, transform: `scale(${0.94 + progress * 0.06})` }}
                    >
                        <img src={wash.reveal} alt={wash.revealAlt} loading="lazy" width={1400} height={1000} />
                    </div>

                    <div className="tpl-wagz-wash-bubbles" aria-hidden>
                        {BUBBLES.map((bubble, index) => {
                            const threshold = index / BUBBLES.length;
                            const local = Math.min(1, Math.max(0, (progress - threshold) / 0.18));
                            const popped = progress > threshold + 0.08;
                            return (
                                <span
                                    key={bubble.id}
                                    className={`tpl-wagz-wash-bubble${popped ? ' is-popped' : ''}`}
                                    style={{
                                        left: `${bubble.x}%`,
                                        top: `${bubble.y - progress * 28}%`,
                                        width: bubble.size,
                                        height: bubble.size,
                                        opacity: popped ? 0 : 0.55 + (1 - local) * 0.35,
                                        transform: `scale(${popped ? 1.35 : 1 - local * 0.15})`,
                                    }}
                                />
                            );
                        })}
                    </div>

                    <div className="tpl-wagz-wash-progress" aria-hidden>
                        <span style={{ width: `${progress * 100}%` }} />
                    </div>
                </div>
            </div>
        </section>
    );
}
