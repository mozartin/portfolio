import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

function Sprockets({ count = 64 }) {
    return (
        <>
            {Array.from({ length: count }, (_, i) => (
                <span key={i} />
            ))}
        </>
    );
}

export default function FilmStrip({
    frames,
    title,
    hint = 'Auto-advancing reel — drag to take over',
    onOpen,
}) {
    const wrapRef = useRef(null);
    const trackRef = useRef(null);
    const offsetRef = useRef(0);
    const velocityRef = useRef(0);
    const draggingRef = useRef(false);
    const pausedRef = useRef(false);
    const lastXRef = useRef(0);
    const lastTRef = useRef(0);
    const startXRef = useRef(0);
    const movedRef = useRef(false);
    const loopWidthRef = useRef(0);
    const rafRef = useRef(0);
    const resumeTimerRef = useRef(0);
    const [dragging, setDragging] = useState(false);

    const scheduleResume = useCallback((ms = 1600) => {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = window.setTimeout(() => {
            pausedRef.current = false;
        }, ms);
    }, []);

    const loopFrames = useMemo(() => [...frames, ...frames, ...frames], [frames]);

    const measureLoop = useCallback(() => {
        const track = trackRef.current;
        if (!track || !frames.length) return;
        // One set width = total / 3 (we render 3 copies)
        loopWidthRef.current = track.scrollWidth / 3;
    }, [frames.length]);

    const normalize = useCallback((value) => {
        const loop = loopWidthRef.current;
        if (!loop) return value;
        let next = value;
        while (next <= -loop) next += loop;
        while (next > 0) next -= loop;
        return next;
    }, []);

    const apply = useCallback(
        (value) => {
            const next = normalize(value);
            offsetRef.current = next;
            if (trackRef.current) {
                trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;
            }
        },
        [normalize],
    );

    useEffect(() => {
        measureLoop();
        const onResize = () => measureLoop();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [measureLoop, loopFrames]);

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const AUTO_SPEED = 0.55; // px per frame ~33px/s at 60fps

        const tick = () => {
            if (!draggingRef.current) {
                if (Math.abs(velocityRef.current) > 0.04) {
                    apply(offsetRef.current + velocityRef.current);
                    velocityRef.current *= 0.95;
                } else if (!pausedRef.current && !reduced) {
                    velocityRef.current = 0;
                    apply(offsetRef.current - AUTO_SPEED);
                } else {
                    velocityRef.current = 0;
                }
            }
            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafRef.current);
    }, [apply]);

    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return undefined;

        const onWheel = (event) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey) {
                event.preventDefault();
                pausedRef.current = true;
                apply(offsetRef.current - (event.deltaX || event.deltaY));
                velocityRef.current = 0;
                scheduleResume(1800);
            }
        };

        wrap.addEventListener('wheel', onWheel, { passive: false });
        return () => wrap.removeEventListener('wheel', onWheel);
    }, [apply, scheduleResume]);

    const onPointerDown = (event) => {
        if (event.button !== undefined && event.button !== 0) return;
        draggingRef.current = true;
        pausedRef.current = true;
        movedRef.current = false;
        setDragging(true);
        velocityRef.current = 0;
        startXRef.current = event.clientX;
        lastXRef.current = event.clientX;
        lastTRef.current = performance.now();
    };

    const onPointerMove = (event) => {
        if (!draggingRef.current) return;
        const total = Math.abs(event.clientX - startXRef.current);
        if (total > 6 && !movedRef.current) {
            movedRef.current = true;
            wrapRef.current?.setPointerCapture?.(event.pointerId);
        }
        if (!movedRef.current) return;
        const now = performance.now();
        const dx = event.clientX - lastXRef.current;
        const dt = Math.max(1, now - lastTRef.current);
        apply(offsetRef.current + dx);
        velocityRef.current = (dx / dt) * 16;
        lastXRef.current = event.clientX;
        lastTRef.current = now;
    };

    const onPointerUp = () => {
        draggingRef.current = false;
        setDragging(false);
        if (!movedRef.current) velocityRef.current = 0;
        scheduleResume(1600);
    };

    useEffect(
        () => () => {
            window.clearTimeout(resumeTimerRef.current);
            cancelAnimationFrame(rafRef.current);
        },
        [],
    );

    return (
        <section className="tpl-lumen-film" aria-label={title || 'Film strip gallery'}>
            <div className="tpl-lumen-film-head">
                <h2>{title}</h2>
                <p>{hint}</p>
            </div>
            <div
                ref={wrapRef}
                className={`tpl-lumen-film-track-wrap${dragging ? ' is-dragging' : ''}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onMouseEnter={() => {
                    pausedRef.current = true;
                }}
                onMouseLeave={() => {
                    if (!draggingRef.current) pausedRef.current = false;
                }}
            >
                <div className="tpl-lumen-film-sprockets tpl-lumen-film-sprockets--top" aria-hidden>
                    <Sprockets />
                </div>
                <div className="tpl-lumen-film-sprockets tpl-lumen-film-sprockets--bottom" aria-hidden>
                    <Sprockets />
                </div>
                <div ref={trackRef} className="tpl-lumen-film-track">
                    {loopFrames.map((frame, index) => {
                        const realIndex = index % frames.length;
                        return (
                            <button
                                key={`${frame.id}-${index}`}
                                type="button"
                                className="tpl-lumen-film-frame"
                                data-cursor="view"
                                onClick={(event) => {
                                    if (movedRef.current) {
                                        event.preventDefault();
                                        return;
                                    }
                                    onOpen?.(realIndex);
                                }}
                                aria-label={`Open ${frame.title}`}
                                tabIndex={index < frames.length ? 0 : -1}
                            >
                                <img src={frame.image} alt={frame.alt} loading="lazy" draggable={false} />
                                <span className="tpl-lumen-film-caption">
                                    {String(realIndex + 1).padStart(2, '0')} · {frame.title}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
