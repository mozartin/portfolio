import { CircleDashed, Droplets, SmilePlus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { content, formatEur } from '../content';
import ComfortScale from './ComfortScale';

const ICONS = {
    sensitivity: Droplets,
    missing: CircleDashed,
    crooked: SmilePlus,
    color: Sparkles,
};

export default function TreatmentFinder({ onNavigate }) {
    const concerns = content.studio.concerns;
    const [activeId, setActiveId] = useState(concerns[0].id);
    const active = concerns.find((c) => c.id === activeId) || concerns[0];
    const treatment = content.treatments.items.find((t) => t.id === active.treatmentId);
    const Icon = ICONS[active.id] || Sparkles;

    return (
        <div className="tpl-clara-finder">
            <div className="tpl-clara-finder-prompt">
                <p className="tpl-clara-eyebrow">What bothers you?</p>
                <h3>Pick the closest match</h3>
            </div>

            <div className="tpl-clara-finder-chips" role="listbox" aria-label="Concerns">
                {concerns.map((concern) => {
                    const ChipIcon = ICONS[concern.id] || Sparkles;
                    return (
                        <button
                            key={concern.id}
                            type="button"
                            role="option"
                            aria-selected={activeId === concern.id}
                            className={`tpl-clara-chip${activeId === concern.id ? ' is-active' : ''}`}
                            onClick={() => setActiveId(concern.id)}
                        >
                            <ChipIcon size={20} strokeWidth={1.75} aria-hidden />
                            <span>
                                <strong>{concern.label}</strong>
                                <small>{concern.hint}</small>
                            </span>
                        </button>
                    );
                })}
            </div>

            {treatment ? (
                <article className="tpl-clara-finder-result" aria-live="polite">
                    <div className="tpl-clara-finder-result-icon" aria-hidden>
                        <Icon size={28} strokeWidth={1.6} />
                    </div>
                    <div className="tpl-clara-finder-result-body">
                        <p className="tpl-clara-eyebrow">We recommend</p>
                        <h3>{treatment.name}</h3>
                        <p className="tpl-clara-body">{active.note}</p>
                        <div className="tpl-clara-finder-meta">
                            <span>
                                From <strong>{formatEur(treatment.priceFrom)}</strong>
                            </span>
                            <span>{treatment.duration}</span>
                            <ComfortScale level={treatment.comfort} />
                        </div>
                        <div className="tpl-clara-actions">
                            <button
                                type="button"
                                className="tpl-clara-btn tpl-clara-btn-primary"
                                onClick={() => onNavigate('/book', { service: treatment.id })}
                            >
                                Book this treatment
                            </button>
                            <button
                                type="button"
                                className="tpl-clara-btn tpl-clara-btn-secondary"
                                onClick={() => onNavigate('/treatments')}
                            >
                                See all treatments
                            </button>
                        </div>
                    </div>
                </article>
            ) : null}
        </div>
    );
}
