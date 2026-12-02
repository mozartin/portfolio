import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content, formatEur } from '../content';

const empty = {
    name: '',
    email: '',
    phone: '',
    doctor: 'any',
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
    const selectedDoctor = content.book.doctors.find((d) => d.id === values.doctor);

    const summary = useMemo(
        () => ({
            service: selectedService?.label ?? '—',
            price:
                selectedService == null
                    ? '—'
                    : selectedService.price === 0
                      ? 'Complimentary consult'
                      : formatEur(selectedService.price),
            doctor: selectedDoctor?.name ?? '—',
            slot: values.slot || '—',
        }),
        [selectedService, selectedDoctor, values.slot],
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
            <div className="tpl-clara-success" role="status">
                <CheckCircle2 size={36} strokeWidth={1.6} aria-hidden />
                <h3>{content.book.successTitle}</h3>
                <p>{content.book.successBody}</p>
                <dl className="tpl-clara-success-meta">
                    <div>
                        <dt>Treatment</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Clinician</dt>
                        <dd>{summary.doctor}</dd>
                    </div>
                    <div>
                        <dt>Slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>From</dt>
                        <dd>{summary.price}</dd>
                    </div>
                </dl>
                <button
                    type="button"
                    className="tpl-clara-btn tpl-clara-btn-secondary"
                    onClick={() => {
                        setStatus('idle');
                        setValues({ ...empty, service: initialService || '' });
                    }}
                >
                    Book another visit
                </button>
            </div>
        );
    }

    return (
        <div className="tpl-clara-book-layout">
            <form className="tpl-clara-form" onSubmit={onSubmit} noValidate>
                <div className={`tpl-clara-field${errors.name ? ' is-error' : ''}`}>
                    <label htmlFor="clara-name">Full name</label>
                    <input
                        id="clara-name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className="tpl-clara-field-error">{errors.name}</p> : null}
                </div>

                <div className="tpl-clara-form-row">
                    <div className={`tpl-clara-field${errors.email ? ' is-error' : ''}`}>
                        <label htmlFor="clara-email">Email</label>
                        <input
                            id="clara-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => setField('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email ? <p className="tpl-clara-field-error">{errors.email}</p> : null}
                    </div>
                    <div className={`tpl-clara-field${errors.phone ? ' is-error' : ''}`}>
                        <label htmlFor="clara-phone">Phone</label>
                        <input
                            id="clara-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={values.phone}
                            onChange={(e) => setField('phone', e.target.value)}
                            aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone ? <p className="tpl-clara-field-error">{errors.phone}</p> : null}
                    </div>
                </div>

                <div className="tpl-clara-form-row">
                    <div className="tpl-clara-field">
                        <label htmlFor="clara-doctor">Clinician</label>
                        <select
                            id="clara-doctor"
                            value={values.doctor}
                            onChange={(e) => setField('doctor', e.target.value)}
                        >
                            {content.book.doctors.map((doc) => (
                                <option key={doc.id} value={doc.id}>
                                    {doc.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={`tpl-clara-field${errors.service ? ' is-error' : ''}`}>
                        <label htmlFor="clara-service">Treatment</label>
                        <select
                            id="clara-service"
                            value={values.service}
                            onChange={(e) => setField('service', e.target.value)}
                            aria-invalid={Boolean(errors.service)}
                        >
                            <option value="">Select a treatment</option>
                            {content.book.services.map((service) => (
                                <option key={service.id} value={service.id}>
                                    {service.label}
                                    {service.price > 0 ? ` · from ${formatEur(service.price)}` : ' · consult'}
                                </option>
                            ))}
                        </select>
                        {errors.service ? <p className="tpl-clara-field-error">{errors.service}</p> : null}
                    </div>
                </div>

                <fieldset className={`tpl-clara-slots${errors.slot ? ' is-error' : ''}`}>
                    <legend>Available slots</legend>
                    <div className="tpl-clara-slot-grid">
                        {content.book.slots.map((slot) => (
                            <label key={slot} className={`tpl-clara-slot${values.slot === slot ? ' is-active' : ''}`}>
                                <input
                                    type="radio"
                                    name="slot"
                                    value={slot}
                                    checked={values.slot === slot}
                                    onChange={() => setField('slot', slot)}
                                />
                                <span>{slot}</span>
                            </label>
                        ))}
                    </div>
                    {errors.slot ? <p className="tpl-clara-field-error">{errors.slot}</p> : null}
                </fieldset>

                <div className="tpl-clara-field">
                    <label htmlFor="clara-notes">Notes (optional)</label>
                    <textarea
                        id="clara-notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Anxiety, insurance, or what you’d like us to focus on…"
                    />
                </div>

                {status === 'error' ? (
                    <p className="tpl-clara-form-banner is-error" role="alert">
                        Please fix the highlighted fields and try again.
                    </p>
                ) : null}

                <button type="submit" className="tpl-clara-btn tpl-clara-btn-primary">
                    Confirm request
                </button>
            </form>

            <aside className="tpl-clara-book-summary" aria-live="polite">
                <p className="tpl-clara-eyebrow">Visit summary</p>
                <h3>Your request</h3>
                <dl>
                    <div>
                        <dt>Treatment</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Clinician</dt>
                        <dd>{summary.doctor}</dd>
                    </div>
                    <div>
                        <dt>Slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>From</dt>
                        <dd>{summary.price}</dd>
                    </div>
                </dl>
                <p className="tpl-clara-caption">
                    Front-end preview only — no payment is taken online. We confirm availability by email.
                </p>
            </aside>
        </div>
    );
}
