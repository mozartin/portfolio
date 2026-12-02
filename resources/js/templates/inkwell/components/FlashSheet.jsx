import { useCallback, useRef, useState } from 'react';
import { content, formatGbp } from '../content';

function Sticker({ item, artist, onAdd, index }) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [flipped, setFlipped] = useState(false);
    const drag = useRef(null);

    const onPointerDown = (event) => {
        if (event.button !== 0) return;
        const target = event.target;
        if (target.closest('button')) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {
            startX: event.clientX,
            startY: event.clientY,
            origX: offset.x,
            origY: offset.y,
            moved: false,
        };
    };

    const onPointerMove = (event) => {
        if (!drag.current) return;
        const dx = event.clientX - drag.current.startX;
        const dy = event.clientY - drag.current.startY;
        if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
        setOffset({
            x: Math.max(-40, Math.min(40, drag.current.origX + dx)),
            y: Math.max(-40, Math.min(40, drag.current.origY + dy)),
        });
    };

    const onPointerUp = (event) => {
        if (!drag.current) return;
        const wasDrag = drag.current.moved;
        drag.current = null;
        try {
            event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
            /* ignore */
        }
        if (!wasDrag && window.matchMedia('(hover: none)').matches) {
            setFlipped((v) => !v);
        }
    };

    return (
        <div
            className={`tpl-ink-sticker${flipped ? ' is-flipped' : ''}`}
            style={{
                transform: `translate(${offset.x}px, ${offset.y}px) rotate(${item.rotation}deg)`,
                zIndex: 1 + index,
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
        >
            <div className="tpl-ink-sticker-inner">
                <div className="tpl-ink-sticker-face tpl-ink-sticker-front">
                    <img src={item.image} alt={item.alt} loading="lazy" width={400} height={500} draggable={false} />
                    <figcaption>{item.title}</figcaption>
                </div>
                <div className="tpl-ink-sticker-face tpl-ink-sticker-back">
                    <div>
                        <h4>{item.title}</h4>
                        <dl>
                            <div>
                                <dt>Size</dt>
                                <dd>{item.size}</dd>
                            </div>
                            <div>
                                <dt>Price</dt>
                                <dd>{formatGbp(item.price)}</dd>
                            </div>
                            <div>
                                <dt>Artist</dt>
                                <dd>{artist?.name ?? 'Inkwell'}</dd>
                            </div>
                        </dl>
                    </div>
                    <button
                        type="button"
                        className="tpl-ink-btn tpl-ink-btn-primary"
                        onClick={() => onAdd(item)}
                    >
                        Add to booking
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function FlashSheet({ onAdd, styleFilter = 'all' }) {
    const items = content.flash.filter((f) => styleFilter === 'all' || f.style === styleFilter);

    const handleAdd = useCallback(
        (item) => {
            onAdd?.(item);
        },
        [onAdd],
    );

    if (!items.length) {
        return <div className="tpl-ink-empty">No flash in this style right now — try another filter.</div>;
    }

    return (
        <div className="tpl-ink-flash-board">
            <div className="tpl-ink-flash-grid">
                {items.map((item, index) => {
                    const artist = content.artists.find((a) => a.id === item.artistId);
                    return (
                        <Sticker
                            key={item.id}
                            item={item}
                            artist={artist}
                            onAdd={handleAdd}
                            index={index}
                        />
                    );
                })}
            </div>
            <p className="tpl-ink-flash-hint">Drag stickers · Hover or tap to flip · Add to booking</p>
        </div>
    );
}
