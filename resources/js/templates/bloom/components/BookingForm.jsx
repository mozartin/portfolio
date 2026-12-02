import { useMemo, useState } from 'react';
import { content, designSummary, formatEuro } from '../content';

const empty = {
    name: '',
    email: '',
    phone: '',
    service: '',
    master: 'any',
    slot: '',
    notes: '',
};

export default function BookingForm({ design }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        service: design ? 'custom' : '',
        notes: design
            ? `Builder set: ${designSummary(design).shape}, ${designSummary(design).length}, ${designSummary(design).color}, ${designSummary(design).finish}, art: ${designSummary(design).art}`
            : '',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const summary = useMemo(() => (design ? designSummary(design) : null), [design]);

    const selectedService = content.book.services.find((s) => s.id === values.service);
    const total =
        values.service === 'custom' && summary
            ? summary.price
            : selectedService?.price ?? null;

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    const validate = () => {
        const next = {};
        if (!values.name.trim()) next.name = 'Please tell us your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid email so we can confirm.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number we can reach.';
        }
        if (!values.service) next.service = 'Choose a service.';
        if (!values.slot) next.slot = 'Pick a time slot.';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        if (!validate()) {
            setStatus('error');
            return;
        }
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="tpl-bloom-card tpl-bloom-card-static tpl-bloom-success" role="status">
                <div className="tpl-bloom-success-icon" aria-hidden>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M5 13 L10 18 L19 7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <h2>{content.book.success.title}</h2>
                <p className="tpl-bloom-lede" style={{ marginInline: 'auto' }}>
                    {content.book.success.body}
                </p>
            </div>
        );
    }

    return (
        <div className="tpl-bloom-book-layout">
            <form className="tpl-bloom-form tpl-bloom-card tpl-bloom-card-static" onSubmit={onSubmit} noValidate>
                <div className={`tpl-bloom-field${errors.name ? ' is-error' : ''}`}>
                    <label htmlFor="bloom-name">Name</label>
                    <input
                        id="bloom-name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className="tpl-bloom-field-error">{errors.name}</p> : null}
                </div>

                <div className={`tpl-bloom-field${errors.email ? ' is-error' : ''}`}>
                    <label htmlFor="bloom-email">Email</label>
                    <input
                        id="bloom-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? <p className="tpl-bloom-field-error">{errors.email}</p> : null}
                </div>

                <div className={`tpl-bloom-field${errors.phone ? ' is-error' : ''}`}>
                    <label htmlFor="bloom-phone">Phone</label>
                    <input
                        id="bloom-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <p className="tpl-bloom-field-error">{errors.phone}</p> : null}
                </div>

                <div className={`tpl-bloom-field${errors.service ? ' is-error' : ''}`}>
                    <label htmlFor="bloom-service">Service</label>
                    <select
                        id="bloom-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => setField('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                    >
                        <option value="">Select a service</option>
                        {content.book.services.map((service) => (
                            <option key={service.id} value={service.id}>
                                {service.label}
                                {service.price ? ` · ${formatEuro(service.price)}` : ''}
                            </option>
                        ))}
                    </select>
                    {errors.service ? <p className="tpl-bloom-field-error">{errors.service}</p> : null}
                </div>

                <div className="tpl-bloom-field">
                    <label htmlFor="bloom-master">Master</label>
                    <select
                        id="bloom-master"
                        name="master"
                        value={values.master}
                        onChange={(e) => setField('master', e.target.value)}
                    >
                        {content.book.masters.map((master) => (
                            <option key={master.id} value={master.id}>
                                {master.name} — {master.note}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={`tpl-bloom-field${errors.slot ? ' is-error' : ''}`}>
                    <span id="bloom-slot-label">Time slot</span>
                    <div className="tpl-bloom-slots" role="group" aria-labelledby="bloom-slot-label">
                        {content.book.slots.map((slot) => (
                            <button
                                key={slot}
                                type="button"
                                className={`tpl-bloom-slot${values.slot === slot ? ' is-active' : ''}`}
                                aria-pressed={values.slot === slot}
                                onClick={() => setField('slot', slot)}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>
                    {errors.slot ? <p className="tpl-bloom-field-error">{errors.slot}</p> : null}
                </div>

                <div className="tpl-bloom-field">
                    <label htmlFor="bloom-notes">Notes</label>
                    <textarea
                        id="bloom-notes"
                        name="notes"
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Allergies, preferences, reference links…"
                    />
                </div>

                {status === 'error' ? (
                    <p className="tpl-bloom-field-error" role="alert">
                        Please fix the highlighted fields to continue.
                    </p>
                ) : null}

                <button type="submit" className="tpl-bloom-btn tpl-bloom-btn-primary">
                    Request booking
                    {total != null ? ` · ${formatEuro(total)}` : ''}
                </button>
            </form>

            <aside className="tpl-bloom-design-card">
                {summary ? (
                    <div className="tpl-bloom-card tpl-bloom-card-jelly tpl-bloom-card-static">
                        <p className="tpl-bloom-eyebrow">Your Builder set</p>
                        <h3>Design summary</h3>
                        <div className="tpl-bloom-design-rows">
                            <div>
                                <span>Shape</span>
                                <span>{summary.shape}</span>
                            </div>
                            <div>
                                <span>Length</span>
                                <span>{summary.length}</span>
                            </div>
                            <div>
                                <span>Colour</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                    <span
                                        className="tpl-bloom-design-swatch"
                                        style={{ background: summary.colorHex }}
                                        aria-hidden
                                    />
                                    {summary.color}
                                </span>
                            </div>
                            <div>
                                <span>Finish</span>
                                <span>{summary.finish}</span>
                            </div>
                            <div>
                                <span>Art</span>
                                <span>{summary.art}</span>
                            </div>
                            <div>
                                <span>Estimate</span>
                                <span>{formatEuro(summary.price)}</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="tpl-bloom-card tpl-bloom-card-static">
                        <p className="tpl-bloom-eyebrow">Tip</p>
                        <h3>Design before you book</h3>
                        <p className="tpl-bloom-body">
                            Open the Nail Art Builder to compose shape, colour and art. “Book this exact set” carries your design here as a summary card.
                        </p>
                    </div>
                )}
            </aside>
        </div>
    );
}
