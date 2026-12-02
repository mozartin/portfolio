import { useState } from 'react';
import { content } from '../content';

export default function ShadeGuide() {
    const shades = content.studio.shades;
    const [activeId, setActiveId] = useState(shades[1].id);
    const activeIndex = shades.findIndex((s) => s.id === activeId);

    return (
        <div className="tpl-clara-shade">
            <div className="tpl-clara-shade-stage" aria-live="polite">
                {shades.map((shade, index) => (
                    <img
                        key={shade.id}
                        className={`tpl-clara-shade-photo${index === activeIndex ? ' is-active' : ''}`}
                        src={shade.image}
                        alt={shade.alt}
                        width={864}
                        height={1152}
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                ))}
                <div className="tpl-clara-shade-badge">
                    <span className="tpl-clara-shade-chip" style={{ background: shades[activeIndex].color }} />
                    <div>
                        <strong>{shades[activeIndex].code}</strong>
                        <span>{shades[activeIndex].name}</span>
                    </div>
                </div>
            </div>

            <div className="tpl-clara-shade-swatches" role="listbox" aria-label="Whitening shade guide">
                {shades.map((shade) => (
                    <button
                        key={shade.id}
                        type="button"
                        role="option"
                        aria-selected={activeId === shade.id}
                        className={`tpl-clara-swatch${activeId === shade.id ? ' is-active' : ''}`}
                        onClick={() => setActiveId(shade.id)}
                    >
                        <span className="tpl-clara-swatch-color" style={{ background: shade.color }} />
                        <span className="tpl-clara-swatch-meta">
                            <strong>{shade.code}</strong>
                            <small>{shade.name}</small>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
