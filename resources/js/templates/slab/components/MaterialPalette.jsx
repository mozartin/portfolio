import { useState } from 'react';

export default function MaterialPalette({ materials }) {
    const [active, setActive] = useState(materials[0]?.name || null);
    const current = materials.find((m) => m.name === active) || materials[0];

    return (
        <div className="tpl-slab-palette">
            <div className="tpl-slab-palette-swatches" role="list">
                {materials.map((mat) => (
                    <button
                        key={mat.name}
                        type="button"
                        role="listitem"
                        className={`tpl-slab-swatch${active === mat.name ? ' is-active' : ''}`}
                        aria-pressed={active === mat.name}
                        onClick={() => setActive(mat.name)}
                        onMouseEnter={() => setActive(mat.name)}
                        onFocus={() => setActive(mat.name)}
                    >
                        <img src={mat.image} alt="" width={120} height={120} loading="lazy" />
                        <span className="tpl-slab-swatch-label">
                            <strong>{mat.name}</strong>
                            <span className="tpl-slab-mono">{mat.use}</span>
                        </span>
                    </button>
                ))}
            </div>
            {current ? (
                <div className="tpl-slab-palette-preview">
                    <img
                        src={current.image}
                        alt={`${current.name} material sample`}
                        width={600}
                        height={600}
                        loading="lazy"
                    />
                    <div>
                        <p className="tpl-slab-eyebrow">Material</p>
                        <h3>{current.name}</h3>
                        <p className="tpl-slab-mono">Use · {current.use}</p>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
