import { content } from '../content';

function PainDots({ level }) {
    return (
        <span className="tpl-ink-pain" aria-label={`Pain level ${level} of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} className={n <= level ? 'is-on' : undefined} />
            ))}
        </span>
    );
}

export default function PlacementPicker({ value, onChange }) {
    const selected = content.placements.find((p) => p.id === value) || content.placements[0];

    return (
        <div className="tpl-ink-placement">
            <div className="tpl-ink-placement-grid" role="listbox" aria-label="Body placement">
                {content.placements.map((zone) => (
                    <button
                        key={zone.id}
                        type="button"
                        role="option"
                        aria-selected={selected.id === zone.id}
                        className={`tpl-ink-place-card${selected.id === zone.id ? ' is-active' : ''}`}
                        onClick={() => onChange?.(zone.id)}
                    >
                        <strong>{zone.label}</strong>
                        <span className="meta">{zone.size}</span>
                        <PainDots level={zone.pain} />
                    </button>
                ))}
            </div>
            {selected ? (
                <div className="tpl-ink-place-detail" aria-live="polite">
                    <h4>{selected.label}</h4>
                    <p className="tpl-ink-body">{selected.hint}</p>
                    <p className="tpl-ink-mono" style={{ marginTop: 12, color: 'var(--grey)' }}>
                        Typical size {selected.size} · Pain {selected.pain}/5
                    </p>
                </div>
            ) : null}
        </div>
    );
}
