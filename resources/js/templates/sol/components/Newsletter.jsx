import { useState } from 'react';
import { content } from '../content';

export default function Newsletter() {
    const { newsletter } = content.home;
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');

    const onSubmit = (event) => {
        event.preventDefault();
        const value = email.trim();
        if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setStatus('error');
            setMessage('Please enter a valid email address.');
            return;
        }
        setStatus('success');
        setMessage(newsletter.success);
        setEmail('');
    };

    return (
        <div className="tpl-sol-newsletter">
            <p className="tpl-sol-eyebrow">{newsletter.eyebrow}</p>
            <h2>{newsletter.title}</h2>
            <p className="tpl-sol-lede" style={{ marginTop: 12 }}>
                {newsletter.body}
            </p>
            <form className="tpl-sol-newsletter-form" onSubmit={onSubmit} noValidate>
                <label className="visually-hidden" htmlFor="sol-newsletter-email" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
                    Email
                </label>
                <input
                    id="sol-newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={newsletter.placeholder}
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                    }}
                    aria-invalid={status === 'error'}
                />
                <button type="submit" className="tpl-sol-btn tpl-sol-btn-primary">
                    {newsletter.cta}
                </button>
            </form>
            {status !== 'idle' ? (
                <p className={`tpl-sol-form-msg is-${status}`} role="status">
                    {message}
                </p>
            ) : null}
        </div>
    );
}
