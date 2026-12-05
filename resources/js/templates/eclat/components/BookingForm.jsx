import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content, formatEur } from '../content';

const empty = {
    name: '',
    email: '',
    phone: '',
    service: '',
    slot: '',
    notes: '',
};

export default function BookingForm({ initialService }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        service: initialService || '',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const selectedService = content.book.services.find((s) => s.id === values.service);

    const summary = useMemo(
        () => ({
            service: selectedService?.label ?? '—',
            price:
                selectedService == null
                    ? '—'
                    : selectedService.price === 0
                      ? 'Complimentary'
                      : formatEur(selectedService.price),
            slot: values.slot || '—',
        }),
        [selectedService, values.slot],
    );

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
        if (!values.service) next.service = 'Choose a treatment or consult.';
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (status === 'success') {
        return (
            <div className="tpl-eclat-success" role="status">
                <CheckCircle2 size={36} strokeWidth={1.6} aria-hidden />
                <h3>{content.book.successTitle}</h3>
                <p>{content.book.successBody}</p>
                <dl className="tpl-eclat-success-meta">
                    <div>
                        <dt>Treatment</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>From</dt>
                        <dd>{summary.price}</dd>
                    </div>
                    <div>
                        <dt>Name</dt>
                        <dd>{values.name}</dd>
                    </div>
                </dl>
                <button
                    type="button"
                    className="tpl-eclat-btn tpl-eclat-btn-secondary"
                    onClick={() => {
                        setValues({ ...empty, service: initialService || '' });
                        setStatus('idle');
                        setErrors({});
                    }}
                >
                    Make another request
                </button>
            </div>
        );
    }

    return (
        <div className="tpl-eclat-book-layout">
            <form className="tpl-eclat-form" onSubmit={onSubmit} noValidate>
                <div className="tpl-eclat-form-row">
                    <div className={`tpl-eclat-field${errors.name ? ' is-error' : ''}`}>
                        <label htmlFor="eclat-name">Full name</label>
                        <input
                            id="eclat-name"
                            name="name"
                            autoComplete="name"
                            value={values.name}
                            onChange={(e) => setField('name', e.target.value)}
                        />
                        {errors.name ? <span className="tpl-eclat-field-error">{errors.name}</span> : null}
                    </div>
                    <div className={`tpl-eclat-field${errors.email ? ' is-error' : ''}`}>
                        <label htmlFor="eclat-email">Email</label>
                        <input
                            id="eclat-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => setField('email', e.target.value)}
                        />
                        {errors.email ? <span className="tpl-eclat-field-error">{errors.email}</span> : null}
                    </div>
                </div>

                <div className="tpl-eclat-form-row">
                    <div className={`tpl-eclat-field${errors.phone ? ' is-error' : ''}`}>
                        <label htmlFor="eclat-phone">Phone</label>
                        <input
                            id="eclat-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={values.phone}
                            onChange={(e) => setField('phone', e.target.value)}
                        />
                        {errors.phone ? <span className="tpl-eclat-field-error">{errors.phone}</span> : null}
                    </div>
                    <div className={`tpl-eclat-field${errors.service ? ' is-error' : ''}`}>
                        <label htmlFor="eclat-service">Treatment</label>
                        <select
                            id="eclat-service"
                            name="service"
                            value={values.service}
                            onChange={(e) => setField('service', e.target.value)}
                        >
                            <option value="">Select…</option>
                            {content.book.services.map((service) => (
                                <option key={service.id} value={service.id}>
                                    {service.label} · {formatEur(service.price)}
                                </option>
                            ))}
                        </select>
                        {errors.service ? (
                            <span className="tpl-eclat-field-error">{errors.service}</span>
                        ) : null}
                    </div>
                </div>

                <div className={`tpl-eclat-field${errors.slot ? ' is-error' : ''}`}>
                    <label htmlFor="eclat-slot">Preferred slot</label>
                    <select
                        id="eclat-slot"
                        name="slot"
                        value={values.slot}
                        onChange={(e) => setField('slot', e.target.value)}
                    >
                        <option value="">Select…</option>
                        {content.book.slots.map((slot) => (
                            <option key={slot} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>
                    {errors.slot ? <span className="tpl-eclat-field-error">{errors.slot}</span> : null}
                </div>

                <div className="tpl-eclat-field">
                    <label htmlFor="eclat-notes">Skin notes (optional)</label>
                    <textarea
                        id="eclat-notes"
                        name="notes"
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Actives you use, recent peels, sensitivities…"
                    />
                </div>

                {status === 'error' ? (
                    <p className="tpl-eclat-field-error" role="alert">
                        Please fix the highlighted fields to continue.
                    </p>
                ) : null}

                <button type="submit" className="tpl-eclat-btn tpl-eclat-btn-primary">
                    Request appointment
                </button>
            </form>

            <aside className="tpl-eclat-summary" aria-live="polite">
                <h3>Request summary</h3>
                <dl>
                    <div>
                        <dt>Treatment</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Preferred slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>From</dt>
                        <dd>{summary.price}</dd>
                    </div>
                </dl>
                <p className="tpl-eclat-caption" style={{ marginTop: 24 }}>
                    We confirm by email within one working day. No deposit until you approve the plan.
                </p>
            </aside>
        </div>
    );
}
