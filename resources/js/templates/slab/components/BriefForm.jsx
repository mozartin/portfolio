import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { content } from '../content';

const initial = {
    name: '',
    email: '',
    phone: '',
    type: '',
    area: '',
    budget: '',
    timeline: '',
    message: '',
};

function validate(values) {
    const errors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
        errors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = 'Enter a valid email address.';
    }
    if (!values.type) errors.type = 'Select a project type.';
    if (!values.area) errors.area = 'Select an area range.';
    if (!values.budget) errors.budget = 'Select a budget band.';
    if (!values.timeline) errors.timeline = 'Select a timeline.';
    if (!values.message.trim() || values.message.trim().length < 20) {
        errors.message = 'Tell us a little more (at least 20 characters).';
    }
    return errors;
}

export default function BriefForm() {
    const { brief } = content;
    const [values, setValues] = useState(initial);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const [touched, setTouched] = useState({});

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        if (touched[key]) {
            setErrors((prev) => {
                const next = { ...prev };
                const fieldErrors = validate({ ...values, [key]: value });
                if (fieldErrors[key]) next[key] = fieldErrors[key];
                else delete next[key];
                return next;
            });
        }
    };

    const onBlur = (key) => {
        setTouched((prev) => ({ ...prev, [key]: true }));
        const fieldErrors = validate(values);
        setErrors((prev) => {
            const next = { ...prev };
            if (fieldErrors[key]) next[key] = fieldErrors[key];
            else delete next[key];
            return next;
        });
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validate(values);
        setErrors(nextErrors);
        setTouched(
            Object.keys(initial).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
        );
        if (Object.keys(nextErrors).length) {
            setStatus('error');
            return;
        }
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="tpl-slab-form-success" role="status">
                <CheckCircle2 size={28} strokeWidth={1.75} />
                <h3>Brief received.</h3>
                <p>
                    Thank you, {values.name.split(' ')[0]}. We will reply to {values.email} within
                    two working days with availability and a suggested next step.
                </p>
                <button
                    type="button"
                    className="tpl-slab-btn tpl-slab-btn-secondary"
                    onClick={() => {
                        setValues(initial);
                        setErrors({});
                        setTouched({});
                        setStatus('idle');
                    }}
                >
                    Send another brief
                </button>
            </div>
        );
    }

    return (
        <form className="tpl-slab-form" onSubmit={onSubmit} noValidate>
            {status === 'error' ? (
                <div className="tpl-slab-form-banner is-error" role="alert">
                    <AlertCircle size={18} strokeWidth={1.75} />
                    <span>Please fix the highlighted fields and try again.</span>
                </div>
            ) : null}

            <div className="tpl-slab-form-grid">
                <label className={errors.name ? 'is-invalid' : undefined}>
                    <span>Name</span>
                    <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        onBlur={() => onBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        required
                    />
                    {errors.name ? <em>{errors.name}</em> : null}
                </label>

                <label className={errors.email ? 'is-invalid' : undefined}>
                    <span>Email</span>
                    <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        onBlur={() => onBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        required
                    />
                    {errors.email ? <em>{errors.email}</em> : null}
                </label>

                <label>
                    <span>Phone <span className="tpl-slab-optional">(optional)</span></span>
                    <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                    />
                </label>

                <label className={errors.type ? 'is-invalid' : undefined}>
                    <span>Project type</span>
                    <select
                        name="type"
                        value={values.type}
                        onChange={(e) => setField('type', e.target.value)}
                        onBlur={() => onBlur('type')}
                        aria-invalid={Boolean(errors.type)}
                        required
                    >
                        <option value="">Select type</option>
                        {brief.types.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    {errors.type ? <em>{errors.type}</em> : null}
                </label>

                <label className={errors.area ? 'is-invalid' : undefined}>
                    <span>Area</span>
                    <select
                        name="area"
                        value={values.area}
                        onChange={(e) => setField('area', e.target.value)}
                        onBlur={() => onBlur('area')}
                        aria-invalid={Boolean(errors.area)}
                        required
                    >
                        <option value="">Select area</option>
                        {brief.areas.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    {errors.area ? <em>{errors.area}</em> : null}
                </label>

                <label className={errors.budget ? 'is-invalid' : undefined}>
                    <span>Budget</span>
                    <select
                        name="budget"
                        value={values.budget}
                        onChange={(e) => setField('budget', e.target.value)}
                        onBlur={() => onBlur('budget')}
                        aria-invalid={Boolean(errors.budget)}
                        required
                    >
                        <option value="">Select budget</option>
                        {brief.budgets.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    {errors.budget ? <em>{errors.budget}</em> : null}
                </label>

                <label className={`tpl-slab-form-full${errors.timeline ? ' is-invalid' : ''}`}>
                    <span>Timeline</span>
                    <div className="tpl-slab-radio-row" role="radiogroup" aria-label="Timeline">
                        {brief.timeline.map((opt) => (
                            <label key={opt.value} className="tpl-slab-radio">
                                <input
                                    type="radio"
                                    name="timeline"
                                    value={opt.value}
                                    checked={values.timeline === opt.value}
                                    onChange={() => setField('timeline', opt.value)}
                                    onBlur={() => onBlur('timeline')}
                                />
                                <span>{opt.label}</span>
                            </label>
                        ))}
                    </div>
                    {errors.timeline ? <em>{errors.timeline}</em> : null}
                </label>

                <label className={`tpl-slab-form-full${errors.message ? ' is-invalid' : ''}`}>
                    <span>Project notes</span>
                    <textarea
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => setField('message', e.target.value)}
                        onBlur={() => onBlur('message')}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Address, current condition, must-haves, constraints…"
                        required
                    />
                    {errors.message ? <em>{errors.message}</em> : null}
                </label>
            </div>

            <div className="tpl-slab-form-actions">
                <button type="submit" className="tpl-slab-btn tpl-slab-btn-primary">
                    Submit brief
                </button>
                <p className="tpl-slab-mono">Reply within 2 working days · No spam</p>
            </div>
        </form>
    );
}
