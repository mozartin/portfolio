import { useState } from 'react';

const initial = {
    name: '',
    email: '',
    date: '',
    people: '',
    package: 'Pastry box',
    notes: '',
};

export default function CateringForm({ packages }) {
    const [values, setValues] = useState(initial);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const set = (key) => (event) => {
        setValues((v) => ({ ...v, [key]: event.target.value }));
        setSuccess(false);
        setErrors((e) => ({ ...e, [key]: undefined }));
    };

    const validate = () => {
        const next = {};
        if (!values.name.trim()) next.name = 'Name is required.';
        if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            next.email = 'A valid email helps us reply.';
        }
        if (!values.date) next.date = 'Pick a date.';
        if (!values.people || Number(values.people) < 8) next.people = 'Minimum 8 people.';
        return next;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length) return;
        setSuccess(true);
        setValues(initial);
    };

    return (
        <form className="tpl-bb-form" onSubmit={onSubmit} noValidate>
            <div className="tpl-bb-form-row">
                <label className="tpl-bb-field">
                    <span>Name</span>
                    <input type="text" value={values.name} onChange={set('name')} autoComplete="name" />
                    {errors.name ? <em className="tpl-bb-field-error">{errors.name}</em> : null}
                </label>
                <label className="tpl-bb-field">
                    <span>Email</span>
                    <input type="email" value={values.email} onChange={set('email')} autoComplete="email" />
                    {errors.email ? <em className="tpl-bb-field-error">{errors.email}</em> : null}
                </label>
            </div>

            <div className="tpl-bb-form-row">
                <label className="tpl-bb-field">
                    <span>Event date</span>
                    <input type="date" value={values.date} onChange={set('date')} />
                    {errors.date ? <em className="tpl-bb-field-error">{errors.date}</em> : null}
                </label>
                <label className="tpl-bb-field">
                    <span>Headcount</span>
                    <input
                        type="number"
                        min={8}
                        value={values.people}
                        onChange={set('people')}
                        placeholder="12"
                    />
                    {errors.people ? <em className="tpl-bb-field-error">{errors.people}</em> : null}
                </label>
            </div>

            <label className="tpl-bb-field">
                <span>Package</span>
                <select value={values.package} onChange={set('package')}>
                    {packages.map((p) => (
                        <option key={p.name} value={p.name}>
                            {p.name}
                        </option>
                    ))}
                    <option value="Custom mix">Custom mix</option>
                </select>
            </label>

            <label className="tpl-bb-field">
                <span>Notes</span>
                <textarea rows={4} value={values.notes} onChange={set('notes')} placeholder="Delivery address, allergies, timing…" />
            </label>

            {success ? (
                <p className="tpl-bb-form-success" role="status">
                    Request received — we’ll send a quote within one working day.
                </p>
            ) : null}

            <button type="submit" className="tpl-bb-btn tpl-bb-btn-primary">
                Request quote
            </button>
        </form>
    );
}
