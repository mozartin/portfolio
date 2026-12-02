import { useMemo, useState } from 'react';
import { content } from '../content';

const empty = {
    name: '',
    email: '',
    phone: '',
    classId: '',
    note: '',
};

export default function BookingForm({ presetClassId }) {
    const options = useMemo(() => {
        const daysOrder = content.schedule.days;
        return [...content.schedule.classes].sort((a, b) => {
            const di = daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day);
            if (di !== 0) return di;
            return a.start.localeCompare(b.start);
        });
    }, []);

    const [values, setValues] = useState(() => ({
        ...empty,
        classId: presetClassId || options[0]?.id || '',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[key];
                return next;
            });
        }
    };

    const validate = () => {
        const next = {};
        if (!values.name.trim() || values.name.trim().length < 2) {
            next.name = 'Please enter your full name.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid email so we can confirm.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number we can reach.';
        }
        if (!values.classId) {
            next.classId = 'Choose a class.';
        }
        return next;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const next = validate();
        if (Object.keys(next).length) {
            setErrors(next);
            setStatus('error');
            return;
        }
        setErrors({});
        setStatus('success');
    };

    if (status === 'success') {
        const chosen = options.find((c) => c.id === values.classId);
        return (
            <div className="tpl-sol-success" role="status">
                <p className="tpl-sol-eyebrow">Confirmed</p>
                <h3>{content.book.successTitle}</h3>
                <p className="tpl-sol-body" style={{ margin: '12px auto 0', textAlign: 'center' }}>
                    {content.book.successBody}
                    {chosen
                        ? ` You’re down for ${chosen.name} · ${chosen.day} ${chosen.start}.`
                        : ''}
                </p>
            </div>
        );
    }

    return (
        <form className="tpl-sol-form" onSubmit={onSubmit} noValidate>
            <div className="tpl-sol-form-grid">
                <div className={`tpl-sol-field${errors.name ? ' is-error' : ''}`}>
                    <label htmlFor="sol-book-name">Full name</label>
                    <input
                        id="sol-book-name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <span className="tpl-sol-field-error">{errors.name}</span> : null}
                </div>
                <div className={`tpl-sol-field${errors.email ? ' is-error' : ''}`}>
                    <label htmlFor="sol-book-email">Email</label>
                    <input
                        id="sol-book-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? (
                        <span className="tpl-sol-field-error">{errors.email}</span>
                    ) : null}
                </div>
            </div>

            <div className="tpl-sol-form-grid">
                <div className={`tpl-sol-field${errors.phone ? ' is-error' : ''}`}>
                    <label htmlFor="sol-book-phone">Phone</label>
                    <input
                        id="sol-book-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? (
                        <span className="tpl-sol-field-error">{errors.phone}</span>
                    ) : null}
                </div>
                <div className={`tpl-sol-field${errors.classId ? ' is-error' : ''}`}>
                    <label htmlFor="sol-book-class">Class</label>
                    <select
                        id="sol-book-class"
                        name="classId"
                        value={values.classId}
                        onChange={(e) => setField('classId', e.target.value)}
                        aria-invalid={Boolean(errors.classId)}
                    >
                        {options.map((cls) => (
                            <option key={cls.id} value={cls.id}>
                                {cls.day} {cls.start} · {cls.name} ({cls.teacher})
                            </option>
                        ))}
                    </select>
                    {errors.classId ? (
                        <span className="tpl-sol-field-error">{errors.classId}</span>
                    ) : null}
                </div>
            </div>

            <div className="tpl-sol-field">
                <label htmlFor="sol-book-note">Note (optional)</label>
                <textarea
                    id="sol-book-note"
                    name="note"
                    value={values.note}
                    onChange={(e) => setField('note', e.target.value)}
                    placeholder="Injuries, first visit, preferred teacher…"
                />
            </div>

            {status === 'error' ? (
                <p className="tpl-sol-form-msg is-error" role="alert">
                    Please fix the highlighted fields.
                </p>
            ) : null}

            <button type="submit" className="tpl-sol-btn tpl-sol-btn-primary">
                Confirm reservation
            </button>
        </form>
    );
}
