import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content } from '../content';

const empty = {
    name: '',
    email: '',
    phone: '',
    company: '',
    partner: 'any',
    topic: '',
    slot: '',
    notes: '',
};

export default function BookingForm({ initialTopic }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        topic: initialTopic || '',
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const selectedTopic = content.consult.form.topics.find((t) => t.id === values.topic);
    const selectedPartner = content.consult.form.partners.find((p) => p.id === values.partner);

    const summary = useMemo(
        () => ({
            topic: selectedTopic?.label ?? '—',
            partner: selectedPartner?.name ?? '—',
            slot: values.slot || '—',
            company: values.company || '—',
        }),
        [selectedTopic, selectedPartner, values.slot, values.company],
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
        if (!values.name.trim()) next.name = 'Please enter your full name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid work email so we can confirm.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number we can reach.';
        }
        if (!values.topic) next.topic = 'Select a practice topic.';
        if (!values.slot) next.slot = 'Pick a preferred slot.';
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
            <div className="tpl-meridian-success" role="status">
                <CheckCircle2 size={36} strokeWidth={1.6} aria-hidden color="#B8934A" />
                <h3>{content.consult.form.successTitle}</h3>
                <p>{content.consult.form.successBody}</p>
                <dl className="tpl-meridian-success-meta">
                    <div>
                        <dt>Topic</dt>
                        <dd>{summary.topic}</dd>
                    </div>
                    <div>
                        <dt>Partner</dt>
                        <dd>{summary.partner}</dd>
                    </div>
                    <div>
                        <dt>Preferred slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>Organisation</dt>
                        <dd>{summary.company}</dd>
                    </div>
                </dl>
                <button
                    type="button"
                    className="tpl-meridian-btn tpl-meridian-btn-secondary"
                    onClick={() => {
                        setStatus('idle');
                        setValues({ ...empty, topic: initialTopic || '' });
                    }}
                >
                    Submit another request
                </button>
            </div>
        );
    }

    return (
        <div className="tpl-meridian-book-layout">
            <form className="tpl-meridian-form" onSubmit={onSubmit} noValidate>
                <div className="tpl-meridian-form-row">
                    <div className={`tpl-meridian-field${errors.name ? ' is-error' : ''}`}>
                        <label htmlFor="meridian-name">Full name</label>
                        <input
                            id="meridian-name"
                            name="name"
                            autoComplete="name"
                            value={values.name}
                            onChange={(e) => setField('name', e.target.value)}
                        />
                        {errors.name ? <span className="tpl-meridian-field-error">{errors.name}</span> : null}
                    </div>
                    <div className={`tpl-meridian-field${errors.email ? ' is-error' : ''}`}>
                        <label htmlFor="meridian-email">Work email</label>
                        <input
                            id="meridian-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => setField('email', e.target.value)}
                        />
                        {errors.email ? (
                            <span className="tpl-meridian-field-error">{errors.email}</span>
                        ) : null}
                    </div>
                </div>

                <div className="tpl-meridian-form-row">
                    <div className={`tpl-meridian-field${errors.phone ? ' is-error' : ''}`}>
                        <label htmlFor="meridian-phone">Phone</label>
                        <input
                            id="meridian-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={values.phone}
                            onChange={(e) => setField('phone', e.target.value)}
                        />
                        {errors.phone ? (
                            <span className="tpl-meridian-field-error">{errors.phone}</span>
                        ) : null}
                    </div>
                    <div className="tpl-meridian-field">
                        <label htmlFor="meridian-company">Organisation</label>
                        <input
                            id="meridian-company"
                            name="company"
                            autoComplete="organization"
                            value={values.company}
                            onChange={(e) => setField('company', e.target.value)}
                        />
                    </div>
                </div>

                <div className="tpl-meridian-form-row">
                    <div className={`tpl-meridian-field${errors.topic ? ' is-error' : ''}`}>
                        <label htmlFor="meridian-topic">Topic</label>
                        <select
                            id="meridian-topic"
                            name="topic"
                            value={values.topic}
                            onChange={(e) => setField('topic', e.target.value)}
                        >
                            <option value="">Select a topic</option>
                            {content.consult.form.topics.map((topic) => (
                                <option key={topic.id} value={topic.id}>
                                    {topic.label}
                                </option>
                            ))}
                        </select>
                        {errors.topic ? (
                            <span className="tpl-meridian-field-error">{errors.topic}</span>
                        ) : null}
                    </div>
                    <div className="tpl-meridian-field">
                        <label htmlFor="meridian-partner">Preferred partner</label>
                        <select
                            id="meridian-partner"
                            name="partner"
                            value={values.partner}
                            onChange={(e) => setField('partner', e.target.value)}
                        >
                            {content.consult.form.partners.map((partner) => (
                                <option key={partner.id} value={partner.id}>
                                    {partner.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className={`tpl-meridian-field${errors.slot ? ' is-error' : ''}`}>
                    <span id="meridian-slot-label">Preferred slot</span>
                    <div
                        className="tpl-meridian-slots"
                        role="group"
                        aria-labelledby="meridian-slot-label"
                    >
                        {content.consult.form.slots.map((slot) => (
                            <button
                                key={slot}
                                type="button"
                                className={`tpl-meridian-slot${
                                    values.slot === slot ? ' is-selected' : ''
                                }`}
                                aria-pressed={values.slot === slot}
                                onClick={() => setField('slot', slot)}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>
                    {errors.slot ? <span className="tpl-meridian-field-error">{errors.slot}</span> : null}
                </div>

                <div className="tpl-meridian-field">
                    <label htmlFor="meridian-notes">Brief context (optional)</label>
                    <textarea
                        id="meridian-notes"
                        name="notes"
                        rows={4}
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Deadlines, counterparties, or documents you already have…"
                    />
                </div>

                {status === 'error' ? (
                    <p className="tpl-meridian-field-error" role="alert">
                        Please correct the highlighted fields.
                    </p>
                ) : null}

                <button type="submit" className="tpl-meridian-btn tpl-meridian-btn-primary">
                    Request consult
                </button>
            </form>

            <aside className="tpl-meridian-aside">
                <h3>What happens next</h3>
                <p>
                    Conflict check within one business day. If we are a fit, we propose a 30-minute
                    partner call — complimentary — then a strategy memo if you proceed.
                </p>
                <dl>
                    <div>
                        <dt>Response time</dt>
                        <dd>Within 1 business day</dd>
                    </div>
                    <div>
                        <dt>First call</dt>
                        <dd>Complimentary · 30 min</dd>
                    </div>
                    <div>
                        <dt>Confidentiality</dt>
                        <dd>Attorney–client privilege sought from first substantive exchange</dd>
                    </div>
                </dl>
            </aside>
        </div>
    );
}
