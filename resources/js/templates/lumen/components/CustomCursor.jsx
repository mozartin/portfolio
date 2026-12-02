import { useEffect, useRef, useState } from 'react';

/**
 * Viewfinder cursor — tiny focus pip + lagging aperture ring.
 * On links / openable frames the ring opens into corner marks (no labels).
 */
export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [mode, setMode] = useState('idle'); // idle | frame | press
    const rootRef = useRef(null);
    const pipRef = useRef(null);
    const ringRef = useRef(null);
    const state = useRef({
        x: 0,
        y: 0,
        rx: 0,
        ry: 0,
        visible: false,
        mode: 'idle',
        raf: 0,
    });

    useEffect(() => {
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!fine || reduced) return undefined;

        setEnabled(true);
        const tpl = document.querySelector('.tpl-lumen');
        tpl?.classList.add('has-custom-cursor');

        const s = state.current;

        const tick = () => {
            // Soft lag on the aperture — slight focus hunt, stays close
            s.rx += (s.x - s.rx) * 0.32;
            s.ry += (s.y - s.ry) * 0.32;

            if (pipRef.current) {
                pipRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
            }
            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${s.rx}px, ${s.ry}px, 0) translate(-50%, -50%)`;
            }
            s.raf = requestAnimationFrame(tick);
        };
        s.raf = requestAnimationFrame(tick);

        const resolveMode = (target) => {
            if (!target?.closest('.tpl-lumen')) return null;
            if (target.closest('input, textarea, select, label, .tpl-lumen-lightbox')) {
                return 'hide';
            }
            if (
                target.closest(
                    'a[href], button, [data-cursor="view"], .tpl-lumen-film-frame, .tpl-lumen-sheet-cell',
                )
            ) {
                return 'frame';
            }
            return 'idle';
        };

        const onMove = (event) => {
            s.x = event.clientX;
            s.y = event.clientY;
            const target = event.target instanceof Element ? event.target : null;
            const next = resolveMode(target);
            if (next === null || next === 'hide') {
                s.visible = false;
                setVisible(false);
                return;
            }
            if (!s.visible) {
                s.visible = true;
                setVisible(true);
                s.rx = s.x;
                s.ry = s.y;
            }
            if (s.mode !== next && s.mode !== 'press') {
                s.mode = next;
                setMode(next);
            }
        };

        const onDown = () => {
            if (!s.visible) return;
            s.mode = 'press';
            setMode('press');
        };

        const onUp = (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const next = resolveMode(target);
            if (next === null || next === 'hide') {
                s.mode = 'idle';
                setMode('idle');
                return;
            }
            s.mode = next;
            setMode(next);
        };

        const onLeave = () => {
            s.visible = false;
            setVisible(false);
        };

        const onHash = () => {
            s.visible = false;
            s.mode = 'idle';
            setVisible(false);
            setMode('idle');
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        window.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);
        window.addEventListener('hashchange', onHash);
        document.documentElement.addEventListener('mouseleave', onLeave);

        return () => {
            cancelAnimationFrame(s.raf);
            tpl?.classList.remove('has-custom-cursor');
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
            window.removeEventListener('hashchange', onHash);
            document.documentElement.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    if (!enabled) return null;

    const rootClass = [
        'tpl-lumen-cursor',
        visible ? 'is-on' : '',
        mode === 'frame' ? 'is-frame' : '',
        mode === 'press' ? 'is-press' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div ref={rootRef} className={rootClass} aria-hidden>
            <span ref={ringRef} className="tpl-lumen-cursor-ring">
                <i className="tpl-lumen-cursor-mark tl" />
                <i className="tpl-lumen-cursor-mark tr" />
                <i className="tpl-lumen-cursor-mark bl" />
                <i className="tpl-lumen-cursor-mark br" />
            </span>
            <span ref={pipRef} className="tpl-lumen-cursor-pip" />
        </div>
    );
}
