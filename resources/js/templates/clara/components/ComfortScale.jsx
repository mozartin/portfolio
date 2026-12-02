import { content } from '../content';

export default function ComfortScale({ level = 1, compact = false }) {
    const clamped = Math.min(5, Math.max(1, level));
    const legend = content.treatments.comfortLegend.find((item) => item.level === clamped);

    return (
        <div className={`tpl-clara-comfort${compact ? ' is-compact' : ''}`}>
            <div className="tpl-clara-comfort-dots" role="img" aria-label={`Comfort level ${clamped} of 5: ${legend?.label || ''}`}>
                {[1, 2, 3, 4, 5].map((dot) => (
                    <span key={dot} className={`tpl-clara-comfort-dot${dot <= clamped ? ' is-on' : ''}`} />
                ))}
            </div>
            {!compact ? (
                <span className="tpl-clara-comfort-label">
                    Comfort {clamped}/5 · {legend?.label}
                </span>
            ) : null}
        </div>
    );
}
