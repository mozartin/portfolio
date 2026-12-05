import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectIndex({ items, onNavigate }) {
    const [float, setFloat] = useState(null);
    const floatRef = useRef(null);
    const pos = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });
    const raf = useRef(0);
    const reduced = useRef(false);

    useEffect(() => {
        reduced.current =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    useEffect(() => {
        const tick = () => {
            const el = floatRef.current;
            if (el && float) {
                const ease = reduced.current ? 1 : 0.18;
                pos.current.x += (target.current.x - pos.current.x) * ease;
                pos.current.y += (target.current.y - pos.current.y) * ease;
                el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
            }
            raf.current = window.requestAnimationFrame(tick);
        };
        raf.current = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(raf.current);
    }, [float]);

    const place = (event) => {
        const w = 280;
        const h = 200;
        let x = event.clientX + 28;
        let y = event.clientY - 40;
        if (!event.clientX && !event.clientY && event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            x = Math.min(window.innerWidth - w - 16, rect.right - w);
            y = Math.max(80, rect.top - 20);
        }
        x = Math.min(window.innerWidth - w - 16, Math.max(16, x));
        y = Math.min(window.innerHeight - h - 16, Math.max(16, y));
        return { x, y };
    };

    const onEnter = useCallback((item, event) => {
        if (window.matchMedia('(hover: none)').matches) return;
        const next = place(event);
        target.current = next;
        pos.current = next;
        setFloat(item);
    }, []);

    const onMove = useCallback((event) => {
        if (!float) return;
        target.current = place(event);
    }, [float]);

    const onLeave = useCallback(() => setFloat(null), []);

    return (
        <div className="tpl-slab-index">
            <div className="tpl-slab-index-head tpl-slab-mono" aria-hidden>
                <span>No.</span>
                <span>Project</span>
                <span className="is-hide-sm">Location</span>
                <span className="is-hide-sm">Type</span>
                <span>Year</span>
                <span aria-hidden />
            </div>
            <ul className="tpl-slab-index-list">
                {items.map((item) => {
                    const interactive = !item.comingSoon;
                    const Tag = interactive ? 'button' : 'div';
                    return (
                        <li key={item.slug}>
                            <Tag
                                type={interactive ? 'button' : undefined}
                                className={`tpl-slab-index-row${item.comingSoon ? ' is-soon' : ''}`}
                                onMouseEnter={(e) => onEnter(item, e)}
                                onMouseMove={onMove}
                                onMouseLeave={onLeave}
                                onFocus={(e) => onEnter(item, e)}
                                onBlur={onLeave}
                                onClick={() => {
                                    if (interactive) onNavigate(`/projects/${item.slug}`);
                                }}
                                aria-label={
                                    interactive
                                        ? `Open case study ${item.title}`
                                        : `${item.title} — documentation forthcoming`
                                }
                            >
                                <span className="tpl-slab-mono tpl-slab-index-num">{item.number}</span>
                                <span className="tpl-slab-index-title">{item.title}</span>
                                <span className="tpl-slab-index-meta is-hide-sm">{item.location}</span>
                                <span className="tpl-slab-index-meta is-hide-sm">{item.type}</span>
                                <span className="tpl-slab-mono">{item.year}</span>
                                <span className="tpl-slab-index-icon" aria-hidden>
                                    {item.comingSoon ? (
                                        <span className="tpl-slab-mono">Soon</span>
                                    ) : (
                                        <ArrowUpRight size={18} strokeWidth={1.75} />
                                    )}
                                </span>
                            </Tag>
                        </li>
                    );
                })}
            </ul>

            {float ? (
                <div ref={floatRef} className="tpl-slab-float" aria-hidden>
                    <img src={float.image} alt="" width={560} height={400} />
                    <div className="tpl-slab-float-meta">
                        <span className="tpl-slab-mono">{float.number}</span>
                        <span>{float.area}</span>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
