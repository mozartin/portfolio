import { useCallback, useEffect, useRef, useState } from 'react';
import { content, formatEur } from '../content';

export default function MenuHover() {
    const [activeCat, setActiveCat] = useState(content.menu.categories[0].id);
    const [float, setFloat] = useState(null);
    const floatRef = useRef(null);
    const pos = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });
    const raf = useRef(0);
    const reduced = useRef(false);

    const category = content.menu.categories.find((c) => c.id === activeCat) || content.menu.categories[0];

    useEffect(() => {
        reduced.current =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    useEffect(() => {
        const tick = () => {
            const el = floatRef.current;
            if (el && float) {
                const ease = reduced.current ? 1 : 0.16;
                pos.current.x += (target.current.x - pos.current.x) * ease;
                pos.current.y += (target.current.y - pos.current.y) * ease;
                el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
            }
            raf.current = window.requestAnimationFrame(tick);
        };
        raf.current = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(raf.current);
    }, [float]);

    const onEnter = useCallback((item, event) => {
        let x = event.clientX + 24;
        let y = event.clientY - 40;
        // Keyboard focus often reports 0,0 — park the float beside the row instead.
        if (!event.clientX && !event.clientY && event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            x = Math.min(window.innerWidth - 220, rect.right - 220);
            y = Math.max(80, rect.top - 20);
        }
        target.current = { x, y };
        pos.current = { x, y };
        setFloat(item);
    }, []);

    const onMove = useCallback((event) => {
        target.current = { x: event.clientX + 24, y: event.clientY - 40 };
    }, []);

    const onLeave = useCallback(() => {
        setFloat(null);
    }, []);

    return (
        <div className="tpl-bb-menu-hover">
            <div className="tpl-bb-menu-tabs" role="tablist" aria-label="Menu categories">
                {content.menu.categories.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={activeCat === cat.id}
                        className={`tpl-bb-menu-tab${activeCat === cat.id ? ' is-active' : ''}`}
                        onClick={() => {
                            setActiveCat(cat.id);
                            setFloat(null);
                        }}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <ul className="tpl-bb-menu-list" role="tabpanel">
                {category.items.map((item) => (
                    <li key={item.id}>
                        <button
                            type="button"
                            className="tpl-bb-menu-row"
                            onMouseEnter={(e) => onEnter(item, e)}
                            onMouseMove={onMove}
                            onMouseLeave={onLeave}
                            onFocus={(e) => onEnter(item, e)}
                            onBlur={onLeave}
                        >
                            <span className="tpl-bb-menu-row-text">
                                <strong>{item.name}</strong>
                                <span>{item.detail}</span>
                            </span>
                            <span className="tpl-bb-menu-row-price">{formatEur(item.price)}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <div
                ref={floatRef}
                className={`tpl-bb-menu-float${float ? ' is-visible' : ''}`}
                aria-hidden={!float}
            >
                {float ? (
                    <>
                        <img src={float.image} alt="" width={280} height={280} />
                        <p>{float.name}</p>
                    </>
                ) : null}
            </div>

            <p className="tpl-bb-menu-hint">Hover or focus an item to see its photo follow along.</p>
        </div>
    );
}
