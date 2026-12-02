import { useState } from 'react';
import { content } from '../content';

const initial = {
    name: '',
    email: '',
    subject: content.contact.subjects[0],
    message: '',
};

export default function ContactForm() {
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
        if (!values.name.trim()) next.name = 'Please add your name.';
        if (!values.email.trim()) next.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'That email looks off.';
        if (!values.message.trim() || values.message.trim().length < 12) {
            next.message = 'Tell us a little more (at least a sentence).';
        }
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
            <label className="tpl-bb-field">
                <span>Name</span>
                <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={set('name')}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <em className="tpl-bb-field-error">{errors.name}</em> : null}
            </label>

            <label className="tpl-bb-field">
                <span>Email</span>
                <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={set('email')}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <em className="tpl-bb-field-error">{errors.email}</em> : null}
            </label>

            <label className="tpl-bb-field">
                <span>Subject</span>
                <select name="subject" value={values.subject} onChange={set('subject')}>
                    {content.contact.subjects.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </label>

            <label className="tpl-bb-field">
                <span>Message</span>
                <textarea
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={set('message')}
                    aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? <em className="tpl-bb-field-error">{errors.message}</em> : null}
            </label>

            {success ? (
                <p className="tpl-bb-form-success" role="status">
                    Thanks — we got your note and will reply within one working day.
                </p>
            ) : null}

            <button type="submit" className="tpl-bb-btn tpl-bb-btn-primary">
                Send message
            </button>
        </form>
    );
}
