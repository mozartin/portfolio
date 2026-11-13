import { useEffect, useRef, useState } from 'react';

const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 800;

/** Leisurely browse down (~px/ms), then a calmer return up. */
const DOWN_SPEED = 0.38;
const UP_SPEED = 0.72;
const BOTTOM_PAUSE_MS = 420;

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function animateScroll(win, from, to, duration, signal) {
    return new Promise((resolve) => {
        if (duration <= 0 || from === to) {
            win.scrollTo(0, to);
            resolve(false);
            return;
        }

        const start = performance.now();
        let frame = 0;

        const tick = (now) => {
            if (signal.cancelled) {
                resolve(true);
                return;
            }

            const t = Math.min(1, (now - start) / duration);
            win.scrollTo(0, from + (to - from) * easeInOutCubic(t));

            if (t < 1) {
                frame = win.requestAnimationFrame(tick);
            } else {
                resolve(false);
            }
        };

        frame = win.requestAnimationFrame(tick);
        signal.cancel = () => {
            win.cancelAnimationFrame(frame);
            signal.cancelled = true;
        };
    });
}

function wait(ms, signal) {
    return new Promise((resolve) => {
        const id = window.setTimeout(() => resolve(false), ms);
        signal.cancel = () => {
            window.clearTimeout(id);
            signal.cancelled = true;
            resolve(true);
        };
    });
}

async function runBrowseTour(iframe, signal) {
    const win = iframe.contentWindow;
    if (!win) return;

    const doc = win.document.documentElement;
    const max = Math.max(0, doc.scrollHeight - win.innerHeight);
    if (max < 48) return;

    win.scrollTo(0, 0);

    const downMs = Math.max(2800, Math.min(7000, max / DOWN_SPEED));
    const cancelledDown = await animateScroll(win, 0, max, downMs, signal);
    if (cancelledDown || signal.cancelled) return;

    const paused = await wait(BOTTOM_PAUSE_MS, signal);
    if (paused || signal.cancelled) return;

    const upMs = Math.max(1400, Math.min(3200, max / UP_SPEED));
    await animateScroll(win, max, 0, upMs, signal);
}

export default function TemplatePreviewFrame({
    template,
    touring = false,
    className = 'relative aspect-[16/10] overflow-hidden',
}) {
    const frameRef = useRef(null);
    const iframeRef = useRef(null);
    const tourRef = useRef(null);
    const [scale, setScale] = useState(null);

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) return undefined;

        const measure = () => {
            setScale(frame.clientWidth / FRAME_WIDTH);
        };

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(frame);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const iframe = iframeRef.current;
        if (!iframe) return undefined;

        if (!touring) {
            tourRef.current?.cancel?.();
            tourRef.current = null;
            try {
                iframe.contentWindow?.scrollTo(0, 0);
            } catch {
                // ignore
            }
            return undefined;
        }

        if (tourRef.current?.running) return undefined;

        const signal = { cancelled: false, cancel: null, running: true };
        tourRef.current = signal;

        let alive = true;
        (async () => {
            const ready =
                iframe.contentDocument?.readyState === 'complete'
                    ? Promise.resolve()
                    : new Promise((resolve) => {
                          iframe.addEventListener('load', resolve, { once: true });
                      });

            await ready;
            if (!alive || signal.cancelled) return;

            await runBrowseTour(iframe, signal);
            if (tourRef.current === signal) {
                tourRef.current = null;
            }
        })();

        return () => {
            alive = false;
            signal.cancel?.();
            signal.cancelled = true;
            if (tourRef.current === signal) {
                tourRef.current = null;
            }
        };
    }, [touring]);

    useEffect(() => {
        return () => {
            tourRef.current?.cancel?.();
            tourRef.current = null;
        };
    }, []);

    return (
        <div
            ref={frameRef}
            className={className}
            style={{ background: template.previewColor }}
        >
            <iframe
                ref={iframeRef}
                title={`${template.name} preview`}
                src={`/templates/${template.slug}?preview=1`}
                loading="lazy"
                tabIndex={-1}
                className="pointer-events-none absolute left-0 top-0 border-0"
                style={{
                    width: FRAME_WIDTH,
                    height: FRAME_HEIGHT,
                    transform: `scale(${scale ?? 0})`,
                    transformOrigin: 'top left',
                }}
            />
        </div>
    );
}
