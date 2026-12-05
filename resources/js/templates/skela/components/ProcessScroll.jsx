import { useEffect, useRef, useState } from 'react';
import { content } from '../content';

function getScrollParent(node) {
    let el = node?.parentElement;
    while (el) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
            (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
            el.scrollHeight > el.clientHeight + 1
        ) {
            return el;
        }
        el = el.parentElement;
    }
    return document.scrollingElement || document.documentElement;
}

export default function ProcessScroll() {
    const { process } = content;
    const pinRef = useRef(null);
    const trackRef = useRef(null);
    const [active, setActive] = useState(0);
    const [progress, setProgress] = useState(0);
    const stepCount = process.steps.length;

    useEffect(() => {
        const pin = pinRef.current;
        if (!pin) return undefined;

        const scroller = getScrollParent(pin);
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const update = () => {
            if (reduced || window.innerWidth < 960) {
                setProgress(1);
                return;
            }

            const rect = pin.getBoundingClientRect();
            const range = Math.max(rect.height - window.innerHeight, 1);
            const raw = Math.min(1, Math.max(0, -rect.top / range));
            setProgress(raw);

            const index = Math.min(stepCount - 1, Math.floor(raw * stepCount + 0.001));
            setActive(index);
        };

        update();
        scroller.addEventListener('scroll', update, { passive: true });
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            scroller.removeEventListener('scroll', update);
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [stepCount]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;

        const syncLineEnd = () => {
            const last = track.querySelector('.tpl-skela-process-step:last-child');
            const num = last?.querySelector('.tpl-skela-process-num');
            if (!last || !num) return;

            const trackRect = track.getBoundingClientRect();
            const numRect = num.getBoundingClientRect();
            const end = Math.max(0, trackRect.bottom - (numRect.top + numRect.height / 2));
            track.style.setProperty('--process-line-end', `${end}px`);
        };

        syncLineEnd();
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncLineEnd) : null;
        ro?.observe(track);
        window.addEventListener('resize', syncLineEnd);
        return () => {
            ro?.disconnect();
            window.removeEventListener('resize', syncLineEnd);
        };
    }, [active, stepCount]);

    const activate = (index) => {
        setActive(index);
        const pin = pinRef.current;
        if (!pin || window.innerWidth < 960) return;

        const scroller = getScrollParent(pin);
        const pinTop =
            pin.getBoundingClientRect().top +
            (scroller === document.documentElement || scroller === document.body
                ? window.scrollY || document.documentElement.scrollTop || document.body.scrollTop
                : scroller.scrollTop);
        const range = Math.max(pin.offsetHeight - window.innerHeight, 1);
        const target = pinTop + (index / stepCount) * range + 4;

        if (typeof scroller.scrollTo === 'function') {
            scroller.scrollTo({ top: target, behavior: 'smooth' });
        } else {
            scroller.scrollTop = target;
        }
    };

    return (
        <section
            className="tpl-skela-process-pin"
            ref={pinRef}
            style={{ '--process-steps': stepCount }}
            aria-label={process.title}
        >
            <div className="tpl-skela-process-sticky">
                <div className="tpl-skela-container tpl-skela-process-shell">
                    <header className="tpl-skela-process-intro">
                        <p className="tpl-skela-eyebrow">{process.eyebrow}</p>
                        <h2>{process.title}</h2>
                        <p className="tpl-skela-lede">{process.lede}</p>
                    </header>

                    <div className="tpl-skela-process">
                        <div className="tpl-skela-process-track" role="list" ref={trackRef}>
                            <div className="tpl-skela-process-line" aria-hidden>
                                <i style={{ height: `${((active + 1) / stepCount) * 100}%` }} />
                            </div>
                            {process.steps.map((step, index) => {
                                const isActive = active === index;
                                const isDone = index < active;
                                return (
                                    <button
                                        key={step.num}
                                        type="button"
                                        role="listitem"
                                        data-step={index}
                                        className={`tpl-skela-process-step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                                        aria-current={isActive ? 'step' : undefined}
                                        onClick={() => activate(index)}
                                    >
                                        <span className="tpl-skela-process-num tpl-skela-mono">{step.num}</span>
                                        <span className="tpl-skela-process-copy">
                                            <h3>{step.title}</h3>
                                            <p>{step.text}</p>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="tpl-skela-process-visual" aria-hidden>
                            {process.steps.map((step, index) => (
                                <img
                                    key={step.num}
                                    src={step.image}
                                    alt=""
                                    width={1200}
                                    height={900}
                                    className={active === index ? 'is-active' : undefined}
                                    loading={index === 0 ? 'eager' : 'lazy'}
                                />
                            ))}
                            <div className="tpl-skela-process-caption">
                                <span className="tpl-skela-mono">{process.steps[active].num}</span>
                                <span aria-hidden>·</span>
                                <span>{process.steps[active].title}</span>
                            </div>
                        </div>
                    </div>

                    <div className="tpl-skela-process-progress" aria-hidden>
                        <span style={{ width: `${progress * 100}%` }} />
                    </div>
                </div>
            </div>
        </section>
    );
}
