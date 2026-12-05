import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfter({
    before,
    after,
    beforeAlt,
    afterAlt,
    beforeLabel = 'Before',
    afterLabel = 'After',
    caption,
}) {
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
        <div className="tpl-eclat-compare-item">
            <div
                ref={frameRef}
                className="tpl-eclat-compare"
                style={{ '--split': `${split}%` }}
                onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    setDragging(true);
                    const rect = frameRef.current.getBoundingClientRect();
                    const next = ((event.clientX - rect.left) / rect.width) * 100;
                    setSplit(Math.min(92, Math.max(8, next)));
                }}
            >
                <img src={before} alt={beforeAlt} width={900} height={1125} draggable={false} loading="lazy" />
                <img
                    className="tpl-eclat-compare-after"
                    src={after}
                    alt={afterAlt}
                    width={900}
                    height={1125}
                    draggable={false}
                    loading="lazy"
                />
                <span className="tpl-eclat-compare-label is-before">{beforeLabel}</span>
                <span className="tpl-eclat-compare-label is-after">{afterLabel}</span>
                <div className="tpl-eclat-compare-handle" aria-hidden={!dragging}>
                    <button
                        type="button"
                        className="tpl-eclat-compare-knob"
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
            {caption ? <p className="tpl-eclat-compare-caption">{caption}</p> : null}
        </div>
    );
}
