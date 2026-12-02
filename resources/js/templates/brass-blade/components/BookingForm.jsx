import { useMemo, useState } from 'react';
import { content, formatGbp } from '../content';
import BarberTicket from './BarberTicket';

const empty = {
    name: '',
    email: '',
    phone: '',
    service: '',
    barber: 'any',
    slot: '',
    notes: '',
};

export default function BookingForm({ initialService, onStatusChange }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        service: initialService || '',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const [ticket, setTicket] = useState(null);

    const setStatusSafe = (next) => {
        setStatus(next);
        onStatusChange?.(next);
    };

    const selectedService = content.book.services.find((s) => s.id === values.service);
    const selectedBarber = content.book.barbers.find((b) => b.id === values.barber);

    const summary = useMemo(
        () => ({
            service: selectedService?.label ?? '—',
            price: selectedService ? formatGbp(selectedService.price) : '—',
            barber: selectedBarber?.name ?? '—',
            slot: values.slot || '—',
        }),
        [selectedService, selectedBarber, values.slot],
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
        if (!values.service) next.service = 'Choose a service.';
        if (!values.slot) next.slot = 'Pick a time slot.';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        if (!validate()) {
            setStatusSafe('error');
            return;
        }
        const number = String(Math.floor(1000 + Math.random() * 9000));
        setTicket({
            number,
            name: values.name.trim(),
            service: selectedService.label,
            barber: selectedBarber.name,
            slot: values.slot,
            price: formatGbp(selectedService.price),
        });
        setStatusSafe('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (status === 'success' && ticket) {
        return (
            <BarberTicket
                ticket={ticket}
                onReset={() => {
                    setStatusSafe('idle');
                    setTicket(null);
                    setValues({ ...empty, service: initialService || '' });
                }}
            />
        );
    }

    return (
        <div className="tpl-brass-book-layout">
            <form className="tpl-brass-form" onSubmit={onSubmit} noValidate>
                <div className={`tpl-brass-field${errors.name ? ' is-error' : ''}`}>
                    <label htmlFor="brass-name">Name</label>
                    <input
                        id="brass-name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className="tpl-brass-field-error">{errors.name}</p> : null}
                </div>

                <div className={`tpl-brass-field${errors.email ? ' is-error' : ''}`}>
                    <label htmlFor="brass-email">Email</label>
                    <input
                        id="brass-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? <p className="tpl-brass-field-error">{errors.email}</p> : null}
                </div>

                <div className={`tpl-brass-field${errors.phone ? ' is-error' : ''}`}>
                    <label htmlFor="brass-phone">Phone</label>
                    <input
                        id="brass-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <p className="tpl-brass-field-error">{errors.phone}</p> : null}
                </div>

                <div className={`tpl-brass-field${errors.service ? ' is-error' : ''}`}>
                    <label htmlFor="brass-service">Service</label>
                    <select
                        id="brass-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => setField('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                    >
                        <option value="">Select a service</option>
                        {content.book.services.map((service) => (
                            <option key={service.id} value={service.id}>
                                {service.label} · {formatGbp(service.price)}
                            </option>
                        ))}
                    </select>
                    {errors.service ? <p className="tpl-brass-field-error">{errors.service}</p> : null}
                </div>

                <div className="tpl-brass-field">
                    <label htmlFor="brass-barber">Barber</label>
                    <select
                        id="brass-barber"
                        name="barber"
                        value={values.barber}
                        onChange={(e) => setField('barber', e.target.value)}
                    >
                        {content.book.barbers.map((barber) => (
                            <option key={barber.id} value={barber.id}>
                                {barber.name} — {barber.note}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={`tpl-brass-field${errors.slot ? ' is-error' : ''}`}>
                    <span id="brass-slot-label">Time slot</span>
                    <div className="tpl-brass-slots" role="group" aria-labelledby="brass-slot-label">
                        {content.book.slots.map((slot) => (
                            <button
                                key={slot}
                                type="button"
                                className={`tpl-brass-slot${values.slot === slot ? ' is-active' : ''}`}
                                aria-pressed={values.slot === slot}
                                onClick={() => setField('slot', slot)}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>
                    {errors.slot ? <p className="tpl-brass-field-error">{errors.slot}</p> : null}
                </div>

                <div className="tpl-brass-field">
                    <label htmlFor="brass-notes">Notes</label>
                    <textarea
                        id="brass-notes"
                        name="notes"
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Reference photos, sensitivities, event timing…"
                    />
                </div>

                {status === 'error' ? (
                    <p className="tpl-brass-field-error" role="alert">
                        Please fix the highlighted fields to continue.
                    </p>
                ) : null}

                <button type="submit" className="tpl-brass-btn tpl-brass-btn-primary">
                    Confirm booking
                </button>
            </form>

            <aside className="tpl-brass-aside" aria-live="polite">
                <p className="tpl-brass-eyebrow">Your ticket preview</p>
                <h3 style={{ margin: 0 }}>Chair summary</h3>
                <dl>
                    <div>
                        <dt>Service</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Barber</dt>
                        <dd>{summary.barber}</dd>
                    </div>
                    <div>
                        <dt>Slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>Total</dt>
                        <dd className="tpl-brass-price">{summary.price}</dd>
                    </div>
                </dl>
                <p className="tpl-brass-body">{content.contact.mapNote}</p>
            </aside>
        </div>
    );
}
