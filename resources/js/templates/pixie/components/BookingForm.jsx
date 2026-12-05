import { useMemo, useState } from 'react';
import { content } from '../content';

const empty = {
    parentName: '',
    email: '',
    phone: '',
    childName: '',
    childAge: '5-7',
    program: 'language',
    slot: 'Wednesday',
    coupon: '',
    note: '',
};

export default function BookingForm({ presetCoupon = '', presetProgram = '' }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        coupon: presetCoupon || '',
        program: presetProgram || 'language',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const programOptions = useMemo(() => content.programs, []);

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
        if (!values.parentName.trim() || values.parentName.trim().length < 2) {
            next.parentName = 'Please enter your name.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid email so we can confirm.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number we can reach.';
        }
        if (!values.childName.trim()) {
            next.childName = 'Tell us your child’s name.';
        }
        if (!values.childAge) next.childAge = 'Choose an age band.';
        if (!values.program) next.program = 'Choose a program.';
        if (!values.slot) next.slot = 'Pick a preferred day.';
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
        const program = programOptions.find((p) => p.id === values.program);
        return (
            <div className="tpl-pix-success" role="status">
                <p className="tpl-pix-eyebrow">You’re booked (almost)</p>
                <h3>{content.book.successTitle}</h3>
                <p className="tpl-pix-body" style={{ marginTop: 12 }}>
                    {content.book.successBody}
                    {program ? ` Interest noted: ${program.name} on ${values.slot}.` : ''}
                    {values.coupon.trim()
                        ? ` Coupon ${values.coupon.trim().toUpperCase()} applied.`
                        : ''}
                </p>
            </div>
        );
    }

    const f = content.book.form;

    return (
        <form className="tpl-pix-form" onSubmit={onSubmit} noValidate>
            <div className="tpl-pix-form-grid">
                <div className={`tpl-pix-field${errors.parentName ? ' is-error' : ''}`}>
                    <label htmlFor="pix-parent">{f.parentName}</label>
                    <input
                        id="pix-parent"
                        autoComplete="name"
                        value={values.parentName}
                        onChange={(e) => setField('parentName', e.target.value)}
                        aria-invalid={Boolean(errors.parentName)}
                    />
                    {errors.parentName ? <span className="tpl-pix-field-error">{errors.parentName}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.email ? ' is-error' : ''}`}>
                    <label htmlFor="pix-email">{f.email}</label>
                    <input
                        id="pix-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? <span className="tpl-pix-field-error">{errors.email}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.phone ? ' is-error' : ''}`}>
                    <label htmlFor="pix-phone">{f.phone}</label>
                    <input
                        id="pix-phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <span className="tpl-pix-field-error">{errors.phone}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.childName ? ' is-error' : ''}`}>
                    <label htmlFor="pix-child">{f.childName}</label>
                    <input
                        id="pix-child"
                        value={values.childName}
                        onChange={(e) => setField('childName', e.target.value)}
                        aria-invalid={Boolean(errors.childName)}
                    />
                    {errors.childName ? <span className="tpl-pix-field-error">{errors.childName}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.childAge ? ' is-error' : ''}`}>
                    <label htmlFor="pix-age">{f.childAge}</label>
                    <select
                        id="pix-age"
                        value={values.childAge}
                        onChange={(e) => setField('childAge', e.target.value)}
                    >
                        {content.ages.map((age) => (
                            <option key={age.id} value={age.id}>
                                {age.label}
                            </option>
                        ))}
                    </select>
                    {errors.childAge ? <span className="tpl-pix-field-error">{errors.childAge}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.program ? ' is-error' : ''}`}>
                    <label htmlFor="pix-program">{f.program}</label>
                    <select
                        id="pix-program"
                        value={values.program}
                        onChange={(e) => setField('program', e.target.value)}
                    >
                        {programOptions.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.name}
                            </option>
                        ))}
                    </select>
                    {errors.program ? <span className="tpl-pix-field-error">{errors.program}</span> : null}
                </div>
                <div className={`tpl-pix-field${errors.slot ? ' is-error' : ''}`}>
                    <label htmlFor="pix-slot">{f.slot}</label>
                    <select id="pix-slot" value={values.slot} onChange={(e) => setField('slot', e.target.value)}>
                        {f.slots.map((slot) => (
                            <option key={slot} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>
                    {errors.slot ? <span className="tpl-pix-field-error">{errors.slot}</span> : null}
                </div>
                <div className="tpl-pix-field">
                    <label htmlFor="pix-coupon">{f.coupon}</label>
                    <input
                        id="pix-coupon"
                        value={values.coupon}
                        onChange={(e) => setField('coupon', e.target.value)}
                        placeholder="PIXIE-STAR-TRIAL"
                    />
                </div>
                <div className="tpl-pix-field tpl-pix-field-full">
                    <label htmlFor="pix-note">{f.note}</label>
                    <textarea
                        id="pix-note"
                        rows={4}
                        value={values.note}
                        onChange={(e) => setField('note', e.target.value)}
                    />
                </div>
            </div>
            {status === 'error' ? (
                <p className="tpl-pix-form-banner" role="alert">
                    Please fix the highlighted fields.
                </p>
            ) : null}
            <button type="submit" className="tpl-pix-btn tpl-pix-btn-primary">
                {f.submit}
            </button>
        </form>
    );
}
