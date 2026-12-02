import { useMemo, useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { content, formatEur } from '../content';

function PhotoCard({ item, selected, onToggle, multi = false }) {
    return (
        <button
            type="button"
            className={`tpl-bb-photo-card${selected ? ' is-selected' : ''}`}
            onClick={() => onToggle(item)}
            aria-pressed={selected}
        >
            <span className="tpl-bb-photo-card-media">
                <img src={item.image} alt={item.alt} loading="lazy" width={400} height={400} />
            </span>
            <span className="tpl-bb-photo-card-body">
                <strong>{item.name}</strong>
                <span>{formatEur(item.price)}</span>
            </span>
            {selected ? (
                <span className="tpl-bb-photo-card-check" aria-hidden>
                    <Check size={16} strokeWidth={2.5} />
                </span>
            ) : null}
            <span className="tpl-bb-sr-only">{multi ? 'Add or remove' : 'Select'} {item.name}</span>
        </button>
    );
}

export default function BreakfastBuilder() {
    const { builder } = content.menu;
    const [pastry, setPastry] = useState(null);
    const [drink, setDrink] = useState(null);
    const [extras, setExtras] = useState([]);
    const [pickup, setPickup] = useState(builder.pickupSlots[2]);
    const [name, setName] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const lines = useMemo(() => {
        const list = [];
        if (pastry) list.push(pastry);
        if (drink) list.push(drink);
        extras.forEach((e) => list.push(e));
        return list;
    }, [pastry, drink, extras]);

    const total = lines.reduce((sum, item) => sum + item.price, 0);

    const toggleExtra = (item) => {
        setSubmitted(false);
        setExtras((prev) =>
            prev.some((e) => e.id === item.id) ? prev.filter((e) => e.id !== item.id) : [...prev, item],
        );
    };

    const submit = (event) => {
        event.preventDefault();
        if (!pastry || !drink) {
            setError('Pick at least a pastry and a drink.');
            return;
        }
        if (!name.trim()) {
            setError('Add a name for the order.');
            return;
        }
        setError('');
        setSubmitted(true);
    };

    return (
        <div className="tpl-bb-builder">
            <div className="tpl-bb-builder-steps">
                <section>
                    <h3>
                        <span className="tpl-bb-step-num">1</span> Pastry
                    </h3>
                    <div className="tpl-bb-photo-grid">
                        {builder.pastries.map((item) => (
                            <PhotoCard
                                key={item.id}
                                item={item}
                                selected={pastry?.id === item.id}
                                onToggle={(next) => {
                                    setSubmitted(false);
                                    setPastry((cur) => (cur?.id === next.id ? null : next));
                                }}
                            />
                        ))}
                    </div>
                </section>

                <section>
                    <h3>
                        <span className="tpl-bb-step-num">2</span> Drink
                    </h3>
                    <div className="tpl-bb-photo-grid">
                        {builder.drinks.map((item) => (
                            <PhotoCard
                                key={item.id}
                                item={item}
                                selected={drink?.id === item.id}
                                onToggle={(next) => {
                                    setSubmitted(false);
                                    setDrink((cur) => (cur?.id === next.id ? null : next));
                                }}
                            />
                        ))}
                    </div>
                </section>

                <section>
                    <h3>
                        <span className="tpl-bb-step-num">3</span> Extras
                    </h3>
                    <div className="tpl-bb-photo-grid">
                        {builder.extras.map((item) => (
                            <PhotoCard
                                key={item.id}
                                item={item}
                                selected={extras.some((e) => e.id === item.id)}
                                onToggle={toggleExtra}
                                multi
                            />
                        ))}
                    </div>
                </section>
            </div>

            <aside className="tpl-bb-receipt" aria-live="polite">
                <div className="tpl-bb-receipt-head">
                    <p className="tpl-bb-eyebrow">Your order</p>
                    <h3>Breakfast receipt</h3>
                </div>

                {lines.length === 0 ? (
                    <p className="tpl-bb-receipt-empty">Select items to build your receipt.</p>
                ) : (
                    <ul className="tpl-bb-receipt-lines">
                        {lines.map((item) => (
                            <li key={item.id}>
                                <img src={item.image} alt="" width={48} height={48} />
                                <span>{item.name}</span>
                                <strong>{formatEur(item.price)}</strong>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="tpl-bb-receipt-total">
                    <span>Total</span>
                    <strong>{formatEur(total)}</strong>
                </div>

                <form className="tpl-bb-receipt-form" onSubmit={submit} noValidate>
                    <label className="tpl-bb-field">
                        <span>Pickup time</span>
                        <div className="tpl-bb-pickup">
                            <Clock size={18} strokeWidth={2} aria-hidden />
                            <select
                                value={pickup}
                                onChange={(e) => {
                                    setPickup(e.target.value);
                                    setSubmitted(false);
                                }}
                            >
                                {builder.pickupSlots.map((slot) => (
                                    <option key={slot} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </label>

                    <label className="tpl-bb-field">
                        <span>Name on order</span>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                setSubmitted(false);
                            }}
                            placeholder="Nora V."
                            autoComplete="name"
                        />
                    </label>

                    {error ? (
                        <p className="tpl-bb-form-error" role="alert">
                            {error}
                        </p>
                    ) : null}

                    {submitted ? (
                        <p className="tpl-bb-form-success" role="status">
                            Reserved for {pickup}. We’ll call your name at the counter — see you soon,
                            {name.trim()}.
                        </p>
                    ) : null}

                    <button type="submit" className="tpl-bb-btn tpl-bb-btn-primary tpl-bb-btn-block">
                        Reserve pickup
                    </button>
                </form>
            </aside>
        </div>
    );
}
