import { useMemo, useState } from 'react';
import { Check, PawPrint } from 'lucide-react';
import { content, formatEur } from '../content';

function roundEuro(value) {
    return Math.round(value);
}

export default function PriceCalculator({ onNavigate, compact = false }) {
    const calc = content.packages.calculator;
    const [pet, setPet] = useState('dog');
    const [size, setSize] = useState('medium');
    const [coat, setCoat] = useState('short');
    const [pkg, setPkg] = useState('full');
    const [addons, setAddons] = useState(() => new Set());

    const sizeMeta = calc.sizes.find((s) => s.id === size) || calc.sizes[2];
    const coatMeta = calc.coats.find((c) => c.id === coat) || calc.coats[0];
    const pkgMeta = calc.packages.find((p) => p.id === pkg) || calc.packages[1];

    const total = useMemo(() => {
        const base = pet === 'cat' ? pkgMeta.baseCat : pkgMeta.baseDog;
        const sizeMult = pet === 'cat' ? 1 : sizeMeta.multiplier;
        const coatMult = coatMeta.multiplier;
        const packageTotal = roundEuro(base * sizeMult * coatMult);
        const addonTotal = [...addons].reduce((sum, id) => {
            const item = calc.addons.find((a) => a.id === id);
            return sum + (item?.price || 0);
        }, 0);
        return packageTotal + addonTotal;
    }, [pet, sizeMeta, coatMeta, pkgMeta, addons, calc.addons]);

    const toggleAddon = (id) => {
        setAddons((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const bookThis = () => {
        const params = {
            pet,
            size: pet === 'cat' ? undefined : size,
            coat,
            package: pkg,
            addons: [...addons].join(','),
            total: String(total),
        };
        onNavigate('/book', params);
    };

    return (
        <div className={`tpl-wagz-calc${compact ? ' is-compact' : ''}`}>
            <div className="tpl-wagz-calc-steps">
                <section className="tpl-wagz-calc-step" aria-labelledby="wagz-calc-pet">
                    <div className="tpl-wagz-calc-step-head">
                        <span className="tpl-wagz-calc-num">1</span>
                        <h3 id="wagz-calc-pet">Pick your pet</h3>
                    </div>
                    <div className="tpl-wagz-calc-pet-grid" role="radiogroup" aria-label="Pet type">
                        {calc.pets.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="radio"
                                aria-checked={pet === item.id}
                                aria-label={item.label}
                                className={`tpl-wagz-calc-pet${pet === item.id ? ' is-selected' : ''}`}
                                onClick={() => setPet(item.id)}
                            >
                                <PawPrint size={22} strokeWidth={2} aria-hidden />
                                <strong>{item.label}</strong>
                                <span>{item.hint}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {pet === 'dog' ? (
                    <section className="tpl-wagz-calc-step" aria-labelledby="wagz-calc-size">
                        <div className="tpl-wagz-calc-step-head">
                            <span className="tpl-wagz-calc-num">2</span>
                            <h3 id="wagz-calc-size">Choose size</h3>
                        </div>
                        <div className="tpl-wagz-calc-photo-grid" role="radiogroup" aria-label="Dog size">
                            {calc.sizes.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={size === item.id}
                                    aria-label={`${item.label}, ${item.range}`}
                                    className={`tpl-wagz-calc-card${size === item.id ? ' is-selected' : ''}`}
                                    onClick={() => setSize(item.id)}
                                >
                                    <span className="tpl-wagz-calc-card-media">
                                        <img src={item.image} alt="" loading="lazy" width={800} height={800} />
                                    </span>
                                    <strong>{item.label}</strong>
                                    <span>{item.range}</span>
                                    {size === item.id ? (
                                        <span className="tpl-wagz-calc-check" aria-hidden>
                                            <Check size={16} strokeWidth={2.5} />
                                        </span>
                                    ) : null}
                                </button>
                            ))}
                        </div>
                    </section>
                ) : null}

                <section className="tpl-wagz-calc-step" aria-labelledby="wagz-calc-coat">
                    <div className="tpl-wagz-calc-step-head">
                        <span className="tpl-wagz-calc-num">{pet === 'dog' ? '3' : '2'}</span>
                        <h3 id="wagz-calc-coat">Coat type</h3>
                    </div>
                    <div className="tpl-wagz-calc-photo-grid is-three" role="radiogroup" aria-label="Coat type">
                        {calc.coats.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={coat === item.id}
                                    aria-label={`${item.label} coat — ${item.hint}`}
                                    className={`tpl-wagz-calc-card${coat === item.id ? ' is-selected' : ''}`}
                                    onClick={() => setCoat(item.id)}
                                >
                                    <span className="tpl-wagz-calc-card-media">
                                        <img src={item.image} alt="" loading="lazy" width={800} height={800} />
                                    </span>
                                <strong>{item.label}</strong>
                                <span>{item.hint}</span>
                                {coat === item.id ? (
                                    <span className="tpl-wagz-calc-check" aria-hidden>
                                        <Check size={16} strokeWidth={2.5} />
                                    </span>
                                ) : null}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="tpl-wagz-calc-step" aria-labelledby="wagz-calc-pkg">
                    <div className="tpl-wagz-calc-step-head">
                        <span className="tpl-wagz-calc-num">{pet === 'dog' ? '4' : '3'}</span>
                        <h3 id="wagz-calc-pkg">Package</h3>
                    </div>
                    <div className="tpl-wagz-calc-pkg-grid" role="radiogroup" aria-label="Package">
                        {calc.packages.map((item) => {
                            const base = pet === 'cat' ? item.baseCat : item.baseDog;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={pkg === item.id}
                                    className={`tpl-wagz-calc-pkg${pkg === item.id ? ' is-selected' : ''}`}
                                    onClick={() => setPkg(item.id)}
                                >
                                    <strong>{item.label}</strong>
                                    <span>{item.detail}</span>
                                    <em>from {formatEur(base)}</em>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className="tpl-wagz-calc-step" aria-labelledby="wagz-calc-addons">
                    <div className="tpl-wagz-calc-step-head">
                        <span className="tpl-wagz-calc-num">{pet === 'dog' ? '5' : '4'}</span>
                        <h3 id="wagz-calc-addons">Add-ons</h3>
                    </div>
                    <div className="tpl-wagz-calc-addons" role="group" aria-label="Add-ons">
                        {calc.addons.map((item) => {
                            const on = addons.has(item.id);
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={on}
                                    className={`tpl-wagz-calc-addon${on ? ' is-selected' : ''}`}
                                    onClick={() => toggleAddon(item.id)}
                                >
                                    <span>{item.label}</span>
                                    <strong>+{formatEur(item.price)}</strong>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </div>

            <aside className="tpl-wagz-calc-summary" aria-live="polite">
                <p className="tpl-wagz-eyebrow">Live total</p>
                <p className="tpl-wagz-calc-total">{formatEur(total)}</p>
                <ul className="tpl-wagz-calc-summary-list">
                    <li>
                        <span>Pet</span>
                        <strong>{pet === 'dog' ? 'Dog' : 'Cat'}</strong>
                    </li>
                    {pet === 'dog' ? (
                        <li>
                            <span>Size</span>
                            <strong>
                                {sizeMeta.label} · {sizeMeta.range}
                            </strong>
                        </li>
                    ) : null}
                    <li>
                        <span>Coat</span>
                        <strong>{coatMeta.label}</strong>
                    </li>
                    <li>
                        <span>Package</span>
                        <strong>{pkgMeta.label}</strong>
                    </li>
                    <li>
                        <span>Add-ons</span>
                        <strong>
                            {addons.size
                                ? [...addons]
                                      .map((id) => calc.addons.find((a) => a.id === id)?.label)
                                      .filter(Boolean)
                                      .join(', ')
                                : 'None'}
                        </strong>
                    </li>
                </ul>
                <button type="button" className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle" onClick={bookThis}>
                    Book this groom
                </button>
                <p className="tpl-wagz-calc-note">Selections carry into the booking form.</p>
            </aside>
        </div>
    );
}
