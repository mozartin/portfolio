import { useState } from 'react';
import { content } from '../content';

const initial = {
    name: '',
    email: '',
    date: '',
    shootType: '',
    location: '',
    budget: '',
    message: '',
};

export default function InquiryForm() {
    const [values, setValues] = useState(initial);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => {
            if (!prev[key]) return prev;
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    const validate = () => {
        const next = {};
        if (!values.name.trim()) next.name = 'Please enter your name.';
        if (!values.email.trim()) next.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email.';
        if (!values.date) next.date = 'Select a preferred date.';
        if (!values.shootType) next.shootType = 'Choose a shoot type.';
        if (!values.location.trim()) next.location = 'Where will we shoot?';
        if (!values.budget) next.budget = 'Select a budget range.';
        if (!values.message.trim() || values.message.trim().length < 12) {
            next.message = 'Tell me a little more (at least a sentence).';
        }
        return next;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length) {
            setStatus('error');
            return;
        }
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="tpl-lumen-form-success" role="status">
                <h3>Inquiry received.</h3>
                <p className="tpl-lumen-body">
                    Thank you, {values.name.split(' ')[0]}. I will reply to {values.email} within two working days
                    with availability for your {values.shootType.replace('-', ' ')} on {values.date}.
                </p>
                <button
                    type="button"
                    className="tpl-lumen-btn tpl-lumen-btn-secondary"
                    style={{ marginTop: 24 }}
                    onClick={() => {
                        setValues(initial);
                        setStatus('idle');
                        setErrors({});
                    }}
                >
                    Send another inquiry
                </button>
            </div>
        );
    }

    return (
        <form className="tpl-lumen-form" onSubmit={onSubmit} noValidate>
            <div className="tpl-lumen-form-row">
                <div className={`tpl-lumen-field${errors.name ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-name">
                        Name <span className="req">*</span>
                    </label>
                    <input
                        id="lumen-name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                    />
                    {errors.name ? <p className="tpl-lumen-field-error">{errors.name}</p> : null}
                </div>
                <div className={`tpl-lumen-field${errors.email ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-email">
                        Email <span className="req">*</span>
                    </label>
                    <input
                        id="lumen-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                    />
                    {errors.email ? <p className="tpl-lumen-field-error">{errors.email}</p> : null}
                </div>
            </div>

            <div className="tpl-lumen-form-row">
                <div className={`tpl-lumen-field${errors.date ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-date">
                        Date <span className="req">*</span>
                    </label>
                    <input
                        id="lumen-date"
                        name="date"
                        type="date"
                        value={values.date}
                        onChange={(e) => setField('date', e.target.value)}
                    />
                    {errors.date ? <p className="tpl-lumen-field-error">{errors.date}</p> : null}
                </div>
                <div className={`tpl-lumen-field${errors.shootType ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-type">
                        Shoot type <span className="req">*</span>
                    </label>
                    <select
                        id="lumen-type"
                        name="shootType"
                        value={values.shootType}
                        onChange={(e) => setField('shootType', e.target.value)}
                    >
                        <option value="">Select…</option>
                        {content.inquiry.shootTypes.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                    {errors.shootType ? <p className="tpl-lumen-field-error">{errors.shootType}</p> : null}
                </div>
            </div>

            <div className="tpl-lumen-form-row">
                <div className={`tpl-lumen-field${errors.location ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-location">
                        Location <span className="req">*</span>
                    </label>
                    <input
                        id="lumen-location"
                        name="location"
                        placeholder="City, venue, or studio"
                        value={values.location}
                        onChange={(e) => setField('location', e.target.value)}
                    />
                    {errors.location ? <p className="tpl-lumen-field-error">{errors.location}</p> : null}
                </div>
                <div className={`tpl-lumen-field${errors.budget ? ' is-error' : ''}`}>
                    <label htmlFor="lumen-budget">
                        Budget <span className="req">*</span>
                    </label>
                    <select
                        id="lumen-budget"
                        name="budget"
                        value={values.budget}
                        onChange={(e) => setField('budget', e.target.value)}
                    >
                        <option value="">Select…</option>
                        {content.inquiry.budgets.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                    {errors.budget ? <p className="tpl-lumen-field-error">{errors.budget}</p> : null}
                </div>
            </div>

            <div className={`tpl-lumen-field${errors.message ? ' is-error' : ''}`}>
                <label htmlFor="lumen-message">
                    About the day <span className="req">*</span>
                </label>
                <textarea
                    id="lumen-message"
                    name="message"
                    value={values.message}
                    onChange={(e) => setField('message', e.target.value)}
                    placeholder="Guest count, mood references, anything I should know…"
                />
                {errors.message ? <p className="tpl-lumen-field-error">{errors.message}</p> : null}
            </div>

            {status === 'error' ? (
                <p className="tpl-lumen-field-error" role="alert">
                    Please fix the highlighted fields and try again.
                </p>
            ) : null}

            <button type="submit" className="tpl-lumen-btn tpl-lumen-btn-primary">
                Send inquiry
            </button>
        </form>
    );
}
