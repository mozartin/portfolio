import { useEffect, useMemo, useState } from 'react';
import {
    nailArts,
    nailFinishes,
    nailLengths,
    nailShapes,
    polishColors,
    estimatePrice,
    formatEuro,
    DESIGN_STORAGE_KEY,
} from '../content';

const DEFAULT = {
    shape: 'almond',
    length: 'medium',
    color: 'raspberry',
    finish: 'glossy',
    art: 'none',
};

const TIP_COUNT = 5;

function shade(hex, amount) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const r = Math.max(0, Math.min(255, parseInt(full.slice(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(full.slice(2, 4), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(full.slice(4, 6), 16) + amount));
    return `rgb(${r},${g},${b})`;
}

function ArtMark({ art, color }) {
    if (art === 'none') return null;
    if (art === 'french') {
        return <span className="tpl-bloom-tip-art tpl-bloom-tip-art-french" aria-hidden />;
    }
    if (art === 'stars') {
        return (
            <svg className="tpl-bloom-tip-art tpl-bloom-tip-art-stars" viewBox="0 0 24 24" aria-hidden>
                <path
                    fill="#fff"
                    d="M12 3l1.5 5.2H19l-4.2 3.2 1.6 5.1L12 13.8 7.6 16.5l1.6-5.1L5 8.2h5.5z"
                />
            </svg>
        );
    }
    if (art === 'hearts') {
        return (
            <svg className="tpl-bloom-tip-art tpl-bloom-tip-art-hearts" viewBox="0 0 24 24" aria-hidden>
                <path
                    fill={color === '#C2185B' ? '#fff' : '#C2185B'}
                    d="M12 20S4 14 4 9a4 4 0 0 1 7-2.5A4 4 0 0 1 20 9c0 5-8 11-8 11z"
                />
            </svg>
        );
    }
    if (art === 'marble') {
        return <span className="tpl-bloom-tip-art tpl-bloom-tip-art-marble" aria-hidden />;
    }
    return null;
}

export default function NailBuilder({ initialConfig, onBook, compact = false }) {
    const [config, setConfig] = useState(() => ({ ...DEFAULT, ...initialConfig }));
    const [dripTick, setDripTick] = useState(0);
    const [rippleKey, setRippleKey] = useState(0);
    const color = polishColors[config.color] ?? polishColors.raspberry;
    const price = useMemo(() => estimatePrice(config), [config]);

    useEffect(() => {
        if (initialConfig) {
            setConfig((prev) => ({ ...prev, ...initialConfig }));
            setRippleKey((k) => k + 1);
            setDripTick((k) => k + 1);
        }
    }, [initialConfig]);

    const update = (patch) => {
        setConfig((prev) => {
            const next = { ...prev, ...patch };
            if (patch.color || patch.finish) setDripTick((k) => k + 1);
            if (patch.shape || patch.length) setRippleKey((k) => k + 1);
            return next;
        });
    };

    const handleBook = () => {
        try {
            sessionStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify(config));
        } catch {
            // ignore
        }
        onBook?.(config);
    };

    const onArtDrop = (event) => {
        event.preventDefault();
        const art = event.dataTransfer.getData('text/bloom-art');
        if (art) update({ art });
    };

    const tipStyle = {
        '--tip': color.hex,
        '--tip-light': shade(color.hex, 48),
        '--tip-deep': shade(color.hex, -40),
    };

    return (
        <div className="tpl-bloom-builder-layout">
            <div
                className="tpl-bloom-builder-stage"
                onDragOver={(event) => event.preventDefault()}
                onDrop={onArtDrop}
                aria-label="Nail tip preview. Drop art chips here."
            >
                <div
                    key={rippleKey}
                    className={`tpl-bloom-tip-stage is-${config.shape} is-${config.length} is-${config.finish}`}
                    style={tipStyle}
                >
                    <p className="tpl-bloom-tip-stage-label">
                        {config.shape} · {config.length} · {color.label} · {config.finish}
                    </p>
                    <div className="tpl-bloom-tip-fan" role="img" aria-label="Set of five nail tips">
                        {Array.from({ length: TIP_COUNT }, (_, index) => (
                            <div
                                key={index}
                                className="tpl-bloom-tip-preview"
                                style={{ '--i': index, animationDelay: `${index * 70}ms` }}
                            >
                                <span className="tpl-bloom-tip-preview-body">
                                    <span className="tpl-bloom-tip-gloss" aria-hidden />
                                    <ArtMark art={config.art} color={color.hex} />
                                    <span
                                        key={`${dripTick}-${index}`}
                                        className="tpl-bloom-tip-drip"
                                        aria-hidden
                                    />
                                </span>
                                <span className="tpl-bloom-tip-stem" aria-hidden />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="tpl-bloom-controls">
                <div className="tpl-bloom-control-group">
                    <p className="tpl-bloom-control-label">Shape</p>
                    <div className="tpl-bloom-seg" role="group" aria-label="Nail shape">
                        {nailShapes.map((shape) => (
                            <button
                                key={shape.id}
                                type="button"
                                className={config.shape === shape.id ? 'is-active' : undefined}
                                aria-pressed={config.shape === shape.id}
                                onClick={() => update({ shape: shape.id })}
                            >
                                {shape.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="tpl-bloom-control-group">
                    <p className="tpl-bloom-control-label">Length</p>
                    <div className="tpl-bloom-seg" role="group" aria-label="Nail length">
                        {nailLengths.map((length) => (
                            <button
                                key={length.id}
                                type="button"
                                className={config.length === length.id ? 'is-active' : undefined}
                                aria-pressed={config.length === length.id}
                                onClick={() => update({ length: length.id })}
                            >
                                {length.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="tpl-bloom-control-group">
                    <p className="tpl-bloom-control-label">Base colour</p>
                    <div className="tpl-bloom-swatches" role="listbox" aria-label="Polish colours">
                        {Object.values(polishColors).map((swatch) => (
                            <button
                                key={swatch.id}
                                type="button"
                                className={`tpl-bloom-swatch${config.color === swatch.id ? ' is-active' : ''}`}
                                style={{ background: swatch.hex }}
                                aria-label={swatch.label}
                                aria-selected={config.color === swatch.id}
                                role="option"
                                onClick={() => update({ color: swatch.id })}
                            >
                                <span>{swatch.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="tpl-bloom-control-group">
                    <p className="tpl-bloom-control-label">Finish</p>
                    <div className="tpl-bloom-seg" role="group" aria-label="Finish">
                        {nailFinishes.map((finish) => (
                            <button
                                key={finish.id}
                                type="button"
                                className={config.finish === finish.id ? 'is-active' : undefined}
                                aria-pressed={config.finish === finish.id}
                                onClick={() => update({ finish: finish.id })}
                            >
                                {finish.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="tpl-bloom-control-group">
                    <p className="tpl-bloom-control-label">Art — drag onto the tips</p>
                    <div className="tpl-bloom-art-drag">
                        {nailArts.map((art) => (
                            <button
                                key={art.id}
                                type="button"
                                className={`tpl-bloom-art-chip${config.art === art.id ? ' is-active' : ''}`}
                                draggable={art.id !== 'none'}
                                onDragStart={(event) => {
                                    event.dataTransfer.setData('text/bloom-art', art.id);
                                    event.dataTransfer.effectAllowed = 'copy';
                                }}
                                onClick={() => update({ art: art.id })}
                                aria-pressed={config.art === art.id}
                            >
                                <ArtChipIcon art={art.id} />
                                {art.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="tpl-bloom-estimate">
                    <div>
                        <p className="tpl-bloom-control-label" style={{ marginBottom: 4 }}>
                            Estimate
                        </p>
                        <strong>{formatEuro(price)}</strong>
                    </div>
                    {!compact && (
                        <button type="button" className="tpl-bloom-btn tpl-bloom-btn-primary" onClick={handleBook}>
                            Book this exact set
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

function ArtChipIcon({ art }) {
    if (art === 'none') {
        return (
            <svg className="tpl-bloom-art-icon" viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 12h10" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        );
    }
    if (art === 'french') {
        return (
            <svg className="tpl-bloom-art-icon" viewBox="0 0 24 24" aria-hidden>
                <path d="M8 18 C8 10 10 4 12 4 C14 4 16 10 16 18 Z" fill="currentColor" opacity="0.25" />
                <path d="M8 8 C10 5 14 5 16 8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
        );
    }
    if (art === 'stars') {
        return (
            <svg className="tpl-bloom-art-icon" viewBox="0 0 24 24" aria-hidden>
                <path
                    d="M12 3 L13.8 9 L20 9.2 L15 13 L16.8 19 L12 15.8 L7.2 19 L9 13 L4 9.2 L10.2 9 Z"
                    fill="currentColor"
                />
            </svg>
        );
    }
    if (art === 'hearts') {
        return (
            <svg className="tpl-bloom-art-icon" viewBox="0 0 24 24" aria-hidden>
                <path
                    d="M12 20 S4 14 4 9 C4 6 6 4 9 4 C10.5 4 12 5 12 5 C12 5 13.5 4 15 4 C18 4 20 6 20 9 C20 14 12 20 12 20 Z"
                    fill="currentColor"
                />
            </svg>
        );
    }
    return (
        <svg className="tpl-bloom-art-icon" viewBox="0 0 24 24" aria-hidden>
            <path d="M5 18 C9 10 11 8 19 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path
                d="M6 12 C12 12 14 16 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                opacity="0.6"
            />
        </svg>
    );
}
