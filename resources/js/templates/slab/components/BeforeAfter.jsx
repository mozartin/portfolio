import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfter({ before, beforeAlt, after, afterAlt, caption }) {
    const frameRef = useRef(null);
    const [split, setSplit] = useState(52);
    const [dragging, setDragging] = useState(false);

    useEffect(() => {
        if (!dragging) return undefined;

        const onMove = (event) => {
            const frame = frameRef.current;
            if (!frame) return;
            const point = event.touches?.[0] ?? event;
            const rect = frame.getBoundingClientRect();
            const next = ((point.clientX - rect.left) / rect.width) * 100;
            setSplit(Math.min(92, Math.max(8, next)));
        };
        const onUp = () => setDragging(false);

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('touchmove', onMove, { passive: true });
        window.addEventListener('touchend', onUp);
        return () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('touchmove', onMove);
            window.removeEventListener('touchend', onUp);
        };
    }, [dragging]);

    const onKey = (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            setSplit((v) => Math.max(8, v - 3));
        }
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            setSplit((v) => Math.min(92, v + 3));
        }
    };

    return (
        <div className="tpl-slab-compare-wrap">
            <div
                ref={frameRef}
                className="tpl-slab-compare"
                style={{ '--split': `${split}%` }}
                onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    setDragging(true);
                    const rect = frameRef.current.getBoundingClientRect();
                    const next = ((event.clientX - rect.left) / rect.width) * 100;
                    setSplit(Math.min(92, Math.max(8, next)));
                }}
            >
                <img src={before} alt={beforeAlt} width={1600} height={1100} draggable={false} />
                <img
                    className="tpl-slab-compare-after"
                    src={after}
                    alt={afterAlt}
                    width={1600}
                    height={1100}
                    draggable={false}
                />
                <span className="tpl-slab-compare-label is-before tpl-slab-mono">Before</span>
                <span className="tpl-slab-compare-label is-after tpl-slab-mono">After</span>
                <div className="tpl-slab-compare-handle" aria-hidden={!dragging}>
                    <button
                        type="button"
                        className="tpl-slab-compare-knob"
                        aria-label="Drag to compare before and after"
                        aria-valuemin={8}
                        aria-valuemax={92}
                        aria-valuenow={Math.round(split)}
                        role="slider"
                        onKeyDown={onKey}
                    >
                        <MoveHorizontal size={18} strokeWidth={1.75} />
                    </button>
                </div>
            </div>
            {caption ? <p className="tpl-slab-compare-caption tpl-slab-mono">{caption}</p> : null}
        </div>
    );
}
