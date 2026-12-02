import { useMemo, useState } from 'react';
import { content, formatEuro } from '../content';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

function addMonths(date, count) {
    const d = new Date(date);
    d.setMonth(d.getMonth() + count);
    return d;
}

function sameDay(a, b) {
    return (
        a &&
        b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function buildCalendar(monthDate) {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const first = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Monday-first
    const startPad = (first.getDay() + 6) % 7;
    const cells = [];
    for (let i = 0; i < startPad; i += 1) cells.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
        cells.push(new Date(year, month, day));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
}

const empty = {
    name: '',
    email: '',
    phone: '',
    notes: '',
    modality: 'offline',
};

export default function BookingWidget({ initialType = 'individual' }) {
    const today = useMemo(() => startOfDay(new Date()), []);
    const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [date, setDate] = useState(null);
    const [slot, setSlot] = useState('');
    const [sessionType, setSessionType] = useState(initialType);
    const [values, setValues] = useState(empty);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const cells = useMemo(() => buildCalendar(month), [month]);
    const selectedSession = content.book.sessionTypes.find((s) => s.id === sessionType);
    const monthLabel = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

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
        if (!values.name.trim()) next.name = 'Please share your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid email for confirmation.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number I can reach.';
        }
        if (!date) next.date = 'Choose a date on the calendar.';
        if (!slot) next.slot = 'Pick a time slot.';
        if (!sessionType) next.sessionType = 'Select a session type.';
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
            <div className="tpl-stille-book-layout">
                <div className="tpl-stille-form tpl-stille-card-static tpl-stille-success" role="status">
                    <div className="tpl-stille-success-icon" aria-hidden>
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
                    <p className="tpl-stille-lede" style={{ marginInline: 'auto', textAlign: 'center' }}>
                        {content.book.success.body}
                    </p>
                    <button
                        type="button"
                        className="tpl-stille-btn tpl-stille-btn-secondary"
                        onClick={() => {
                            setStatus('idle');
                            setValues(empty);
                            setDate(null);
                            setSlot('');
                            setErrors({});
                        }}
                    >
                        Make another request
                    </button>
                </div>
                <aside className="tpl-stille-aside">
                    <h3>{content.book.aside.title}</h3>
                    <ul>
                        {content.book.aside.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                    <p className="tpl-stille-body" style={{ fontSize: 'var(--text-sm)' }}>
                        {content.address}
                        <br />
                        {content.hours}
                        <br />
                        {content.phone}
                    </p>
                </aside>
            </div>
        );
    }

    return (
        <div className="tpl-stille-book-layout">
            <form className="tpl-stille-form" onSubmit={onSubmit} noValidate>
                <div>
                    <p className="tpl-stille-eyebrow">Session type</p>
                    <div className="tpl-stille-session-picks" role="radiogroup" aria-label="Session type">
                        {content.book.sessionTypes.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="radio"
                                aria-checked={sessionType === item.id}
                                className={`tpl-stille-session-pick${sessionType === item.id ? ' is-selected' : ''}`}
                                onClick={() => {
                                    setSessionType(item.id);
                                    setErrors((prev) => {
                                        const next = { ...prev };
                                        delete next.sessionType;
                                        return next;
                                    });
                                }}
                            >
                                <strong>{item.label}</strong>
                                <span>
                                    {item.duration} · {formatEuro(item.price)}
                                </span>
                            </button>
                        ))}
                    </div>
                    {errors.sessionType ? (
                        <p className="tpl-stille-field-error" style={{ marginTop: 8 }}>
                            {errors.sessionType}
                        </p>
                    ) : null}
                </div>

                <div>
                    <p className="tpl-stille-eyebrow">Format</p>
                    <div className="tpl-stille-toggle" role="group" aria-label="Online or offline">
                        <button
                            type="button"
                            className={values.modality === 'offline' ? 'is-active' : undefined}
                            onClick={() => setField('modality', 'offline')}
                        >
                            In the practice
                        </button>
                        <button
                            type="button"
                            className={values.modality === 'online' ? 'is-active' : undefined}
                            onClick={() => setField('modality', 'online')}
                        >
                            Online
                        </button>
                    </div>
                </div>

                <div className={`tpl-stille-calendar${errors.date ? ' is-error' : ''}`}>
                    <div className="tpl-stille-cal-head">
                        <strong>{monthLabel}</strong>
                        <div className="tpl-stille-cal-nav">
                            <button
                                type="button"
                                aria-label="Previous month"
                                disabled={
                                    month.getFullYear() === today.getFullYear() &&
                                    month.getMonth() <= today.getMonth()
                                }
                                onClick={() => setMonth((m) => addMonths(m, -1))}
                            >
                                ‹
                            </button>
                            <button
                                type="button"
                                aria-label="Next month"
                                onClick={() => setMonth((m) => addMonths(m, 1))}
                            >
                                ›
                            </button>
                        </div>
                    </div>
                    <div className="tpl-stille-cal-grid" aria-hidden>
                        {WEEKDAYS.map((d) => (
                            <div key={d} className="tpl-stille-cal-dow">
                                {d}
                            </div>
                        ))}
                    </div>
                    <div className="tpl-stille-cal-grid" role="grid" aria-label="Choose a date">
                        {cells.map((cell, index) => {
                            if (!cell) {
                                return (
                                    <button
                                        key={`e-${index}`}
                                        type="button"
                                        className="tpl-stille-cal-day is-empty"
                                        tabIndex={-1}
                                        disabled
                                        aria-hidden
                                    />
                                );
                            }
                            const disabled = cell < today || cell.getDay() === 0 || cell.getDay() === 6;
                            const selected = sameDay(cell, date);
                            return (
                                <button
                                    key={cell.toISOString()}
                                    type="button"
                                    className={`tpl-stille-cal-day${selected ? ' is-selected' : ''}`}
                                    disabled={disabled}
                                    aria-pressed={selected}
                                    aria-label={cell.toLocaleDateString('en-GB', {
                                        weekday: 'long',
                                        day: 'numeric',
                                        month: 'long',
                                    })}
                                    onClick={() => {
                                        setDate(cell);
                                        setErrors((prev) => {
                                            const next = { ...prev };
                                            delete next.date;
                                            return next;
                                        });
                                    }}
                                >
                                    {cell.getDate()}
                                </button>
                            );
                        })}
                    </div>
                    {errors.date ? <p className="tpl-stille-field-error">{errors.date}</p> : null}
                </div>

                <div>
                    <p className="tpl-stille-eyebrow">Time</p>
                    <div className="tpl-stille-slots" role="listbox" aria-label="Time slots">
                        {content.book.slots.map((time) => (
                            <button
                                key={time}
                                type="button"
                                role="option"
                                aria-selected={slot === time}
                                className={`tpl-stille-slot${slot === time ? ' is-selected' : ''}`}
                                onClick={() => {
                                    setSlot(time);
                                    setErrors((prev) => {
                                        const next = { ...prev };
                                        delete next.slot;
                                        return next;
                                    });
                                }}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                    {errors.slot ? (
                        <p className="tpl-stille-field-error" style={{ marginTop: 8 }}>
                            {errors.slot}
                        </p>
                    ) : null}
                </div>

                <div className="tpl-stille-form-row two">
                    <div className={`tpl-stille-field${errors.name ? ' is-error' : ''}`}>
                        <label htmlFor="stille-name">Name</label>
                        <input
                            id="stille-name"
                            name="name"
                            autoComplete="name"
                            value={values.name}
                            onChange={(e) => setField('name', e.target.value)}
                            aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name ? <p className="tpl-stille-field-error">{errors.name}</p> : null}
                    </div>
                    <div className={`tpl-stille-field${errors.email ? ' is-error' : ''}`}>
                        <label htmlFor="stille-email">Email</label>
                        <input
                            id="stille-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => setField('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email ? <p className="tpl-stille-field-error">{errors.email}</p> : null}
                    </div>
                </div>

                <div className={`tpl-stille-field${errors.phone ? ' is-error' : ''}`}>
                    <label htmlFor="stille-phone">Phone</label>
                    <input
                        id="stille-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <p className="tpl-stille-field-error">{errors.phone}</p> : null}
                </div>

                <div className="tpl-stille-field">
                    <label htmlFor="stille-notes">What brings you? (optional)</label>
                    <textarea
                        id="stille-notes"
                        name="notes"
                        rows={4}
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="A few sentences are enough."
                    />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                    <button type="submit" className="tpl-stille-btn tpl-stille-btn-primary">
                        Request {selectedSession?.label || 'session'}
                    </button>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--muted)' }}>
                        {selectedSession
                            ? `${selectedSession.duration} · ${formatEuro(selectedSession.price)}`
                            : null}
                        {date
                            ? ` · ${date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                            : ''}
                        {slot ? ` · ${slot}` : ''}
                    </span>
                </div>
            </form>

            <aside className="tpl-stille-aside">
                <h3>{content.book.aside.title}</h3>
                <ul>
                    {content.book.aside.points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
                <p className="tpl-stille-body" style={{ fontSize: 'var(--text-sm)' }}>
                    {content.address}
                    <br />
                    {content.hours}
                    <br />
                    {content.phone}
                </p>
            </aside>
        </div>
    );
}
