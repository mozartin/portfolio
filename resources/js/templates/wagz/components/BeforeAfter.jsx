import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfter({ pair }) {
    const frameRef = useRef(null);
    const [split, setSplit] = useState(54);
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
        <div className="tpl-wagz-compare-wrap">
            <div
                ref={frameRef}
                className="tpl-wagz-compare"
                style={{ '--split': `${split}%` }}
                onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    setDragging(true);
                    const rect = frameRef.current.getBoundingClientRect();
                    const next = ((event.clientX - rect.left) / rect.width) * 100;
                    setSplit(Math.min(92, Math.max(8, next)));
                }}
            >
                <img src={pair.before} alt={pair.beforeAlt} width={1000} height={1200} draggable={false} />
                <img
                    className="tpl-wagz-compare-after"
                    src={pair.after}
                    alt={pair.afterAlt}
                    width={1000}
                    height={1200}
                    draggable={false}
                />
                <span className="tpl-wagz-compare-label is-before">{pair.beforeLabel}</span>
                <span className="tpl-wagz-compare-label is-after">{pair.afterLabel}</span>
                <div className="tpl-wagz-compare-handle" aria-hidden={!dragging}>
                    <button
                        type="button"
                        className="tpl-wagz-compare-knob"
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
            <p className="tpl-wagz-compare-caption">{pair.caption}</p>
        </div>
    );
}
