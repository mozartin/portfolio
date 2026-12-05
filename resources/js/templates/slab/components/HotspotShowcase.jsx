import { useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';
import CropMarks from './CropMarks';

export default function HotspotShowcase({ data }) {
    const [active, setActive] = useState(null);
    const labelId = useId();
    const hotspot = data.hotspots.find((h) => h.id === active) || null;

    useEffect(() => {
        if (!active) return undefined;
        const onKey = (event) => {
            if (event.key === 'Escape') setActive(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [active]);

    return (
        <section className="tpl-slab-showcase" aria-labelledby={labelId}>
            <div className="tpl-slab-container">
                <div className="tpl-slab-showcase-head">
                    <p className="tpl-slab-eyebrow">{data.eyebrow}</p>
                    <h2 id={labelId}>{data.title}</h2>
                    <p className="tpl-slab-lede">{data.caption}</p>
                </div>

                <div className="tpl-slab-showcase-frame">
                    <CropMarks />
                    <div className="tpl-slab-showcase-media">
                        <img
                            src={data.image}
                            alt={data.alt}
                            width={1800}
                            height={1200}
                            loading="lazy"
                        />
                        {data.hotspots.map((pin) => (
                            <button
                                key={pin.id}
                                type="button"
                                className={`tpl-slab-pin${active === pin.id ? ' is-active' : ''}`}
                                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                                aria-expanded={active === pin.id}
                                aria-controls={`slab-pin-card-${pin.id}`}
                                aria-label={`Detail ${pin.number}: ${pin.material}`}
                                onMouseEnter={() => setActive(pin.id)}
                                onFocus={() => setActive(pin.id)}
                                onClick={() => setActive(pin.id)}
                            >
                                <span className="tpl-slab-pin-dot" />
                                <span className="tpl-slab-pin-num tpl-slab-mono">{pin.number}</span>
                            </button>
                        ))}

                        {hotspot ? (
                            <div
                                id={`slab-pin-card-${hotspot.id}`}
                                className={`tpl-slab-pin-card${hotspot.x > 55 ? ' is-left' : ''}${hotspot.y > 55 ? ' is-up' : ''}`}
                                style={{
                                    left: `${hotspot.x}%`,
                                    top: `${hotspot.y}%`,
                                }}
                                role="dialog"
                                aria-label={`${hotspot.material} detail`}
                            >
                                <div className="tpl-slab-pin-card-top">
                                    <span className="tpl-slab-mono">{hotspot.number}</span>
                                    <button
                                        type="button"
                                        className="tpl-slab-pin-close"
                                        aria-label="Close detail"
                                        onClick={() => setActive(null)}
                                    >
                                        <X size={16} strokeWidth={1.75} />
                                    </button>
                                </div>
                                <h3>{hotspot.material}</h3>
                                <dl>
                                    <div>
                                        <dt>Product</dt>
                                        <dd>{hotspot.product}</dd>
                                    </div>
                                    <div>
                                        <dt>Dimension</dt>
                                        <dd>{hotspot.dimension}</dd>
                                    </div>
                                    <div>
                                        <dt>Note</dt>
                                        <dd>{hotspot.note}</dd>
                                    </div>
                                </dl>
                            </div>
                        ) : null}
                    </div>
                    <p className="tpl-slab-showcase-hint tpl-slab-mono">
                        {active
                            ? `Pin ${hotspot.number} · ${hotspot.material}`
                            : '01–05 · hover / tap pins'}
                    </p>
                </div>
            </div>
        </section>
    );
}
