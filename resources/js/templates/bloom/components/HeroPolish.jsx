import { useMemo, useState } from 'react';
import { polishColors } from '../content';

const TIP_KEYS = ['blush', 'raspberry', 'rose', 'cream', 'lilac'];

function shade(hex, amount) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const r = Math.max(0, Math.min(255, parseInt(full.slice(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(full.slice(2, 4), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(full.slice(4, 6), 16) + amount));
    return `rgb(${r},${g},${b})`;
}

export default function HeroPolish({ hint, image, alt }) {
    const palette = useMemo(() => Object.values(polishColors), []);
    const [tips, setTips] = useState(() => TIP_KEYS.map((id) => polishColors[id].hex));
    const [active, setActive] = useState(null);
    const [dripKey, setDripKey] = useState(0);

    const cycle = (index) => {
        setTips((prev) => {
            const next = [...prev];
            const idx = palette.findIndex((c) => c.hex === prev[index]);
            next[index] = palette[(idx + 1) % palette.length].hex;
            return next;
        });
        setActive(index);
        setDripKey((k) => k + 1);
    };

    return (
        <figure className="tpl-bloom-hero-polish">
            <div className="tpl-bloom-hero-polish-media">
                <img src={image} alt={alt} width={1200} height={1500} />
                <div className="tpl-bloom-hero-polish-sheen" aria-hidden />
                <div className="tpl-bloom-hero-polish-overlay">
                    <div className="tpl-bloom-tip-rail" role="group" aria-label="Try polish colours">
                        {tips.map((hex, index) => (
                            <button
                                key={index}
                                type="button"
                                className={`tpl-bloom-tip${active === index ? ' is-active' : ''}`}
                                style={{
                                    '--tip': hex,
                                    '--tip-light': shade(hex, 48),
                                    '--tip-deep': shade(hex, -40),
                                }}
                                aria-label={`Nail tip ${index + 1}. Activate to change polish.`}
                                onMouseEnter={() => cycle(index)}
                                onFocus={() => cycle(index)}
                                onClick={() => cycle(index)}
                            >
                                <span className="tpl-bloom-tip-body">
                                    <span className="tpl-bloom-tip-gloss" aria-hidden />
                                    {active === index ? (
                                        <span
                                            key={`${dripKey}-${index}`}
                                            className="tpl-bloom-tip-drip"
                                            aria-hidden
                                        />
                                    ) : null}
                                </span>
                            </button>
                        ))}
                    </div>
                    {hint ? <p className="tpl-bloom-hand-hint">{hint}</p> : null}
                </div>
            </div>
        </figure>
    );
}
