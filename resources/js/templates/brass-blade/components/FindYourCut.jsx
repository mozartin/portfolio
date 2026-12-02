import { useState } from 'react';
import { content } from '../content';

export default function FindYourCut({ onNavigate, initialShape }) {
    const initial =
        content.faceShapes.find((s) => s.id === initialShape)?.id || content.faceShapes[0].id;
    const [activeId, setActiveId] = useState(initial);
    const active = content.faceShapes.find((s) => s.id === activeId) || content.faceShapes[0];

    return (
        <div className="tpl-brass-picker">
            <div className="tpl-brass-faces" role="listbox" aria-label="Face shapes">
                {content.faceShapes.map((shape) => (
                    <button
                        key={shape.id}
                        type="button"
                        role="option"
                        aria-selected={activeId === shape.id}
                        className={`tpl-brass-face${activeId === shape.id ? ' is-active' : ''}`}
                        onClick={() => setActiveId(shape.id)}
                    >
                        <img src={shape.image} alt={shape.alt} loading="lazy" width={600} height={800} />
                        <strong>{shape.name}</strong>
                        <span>{shape.hint}</span>
                    </button>
                ))}
            </div>

            <div className="tpl-brass-cuts" aria-live="polite">
                <div className="tpl-brass-cuts-head">
                    <div>
                        <p className="tpl-brass-eyebrow">Suggested for {active.name}</p>
                        <h3 style={{ margin: 0 }}>Three cuts that fit</h3>
                    </div>
                </div>
                <div className="tpl-brass-cuts-grid">
                    {active.cuts.map((cut) => (
                        <article key={cut.name} className="tpl-brass-cut-card">
                            <img src={cut.image} alt={cut.alt} loading="lazy" width={700} height={875} />
                            <h4>{cut.name}</h4>
                            <p>Pairs with {cut.service}</p>
                            <button
                                type="button"
                                className="tpl-brass-btn tpl-brass-btn-secondary"
                                onClick={() => onNavigate('/book', { service: cut.serviceId })}
                            >
                                Book {cut.service}
                            </button>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
