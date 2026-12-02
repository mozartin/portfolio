import { useEffect, useId, useRef, useState } from 'react';

/**
 * Full-viewport sun path. Arc is authored in pixel space so it crosses the
 * top edge and continues past the right (+ bottom) edge. The sun is placed
 * with getPointAtLength on every progress tick — same coordinate space as
 * the dashed path, no separate formula.
 */
function buildArc(w, h) {
    // Enter through the top edge, bulge inward, exit cleanly past the right edge.
    const startX = w - Math.min(56, w * 0.04);
    const startY = -96;
    const bulgeX = w - Math.min(240, w * 0.17);
    const endX = w + 120;
    const endY = h * 0.9;
    return `M ${startX} ${startY} C ${bulgeX} ${h * 0.28}, ${bulgeX} ${h * 0.6}, ${endX} ${endY}`;
}

export default function SunPath({ progress = 0 }) {
    const glowId = useId().replace(/:/g, '');
    const pathRef = useRef(null);
    const [size, setSize] = useState({ w: 1440, h: 900 });
    const reduceRef = useRef(false);
    // Force a layout read after mount / resize so getPointAtLength is valid
    const [, bump] = useState(0);

    useEffect(() => {
        reduceRef.current =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const measure = () => {
            setSize({ w: window.innerWidth, h: window.innerHeight });
            // next frame: path `d` is committed, then we can sample
            requestAnimationFrame(() => bump((n) => n + 1));
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    const arcD = buildArc(size.w, size.h);
    const t = Math.min(1, Math.max(0, progress));

    let x = size.w - 64;
    let y = -80;
    const path = pathRef.current;
    if (path) {
        // Keep `d` in sync before measuring (React may not have flushed yet)
        if (path.getAttribute('d') !== arcD) path.setAttribute('d', arcD);
        const length = path.getTotalLength();
        if (length > 0) {
            const pt = path.getPointAtLength(length * t);
            x = pt.x;
            y = pt.y;
        }
    }

    const r = reduceRef.current ? 7 : 7.5 + Math.sin(t * Math.PI) * 1.8;

    return (
        <div className="tpl-sol-sunpath" aria-hidden="true">
            <svg
                viewBox={`0 0 ${size.w} ${size.h}`}
                width={size.w}
                height={size.h}
                preserveAspectRatio="none"
            >
                <defs>
                    <radialGradient id={`sol-glow-${glowId}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#e8a04a" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#e8a04a" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <path ref={pathRef} className="tpl-sol-sun-arc" d={arcD} pathLength="100" />
                {/* Glow first (no filter on the sun itself — keeps center true) */}
                <circle cx={x} cy={y} r={r * 2.8} fill={`url(#sol-glow-${glowId})`} />
                <circle className="tpl-sol-sun" cx={x} cy={y} r={r} />
            </svg>
        </div>
    );
}
