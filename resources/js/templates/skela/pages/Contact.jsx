import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { content } from '../content';
import Reveal from '../components/Reveal';

export default function Contact({ onNavigate }) {
    const page = content.contact;
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const onChange = (key) => (event) => {
        setForm((prev) => ({ ...prev, [key]: event.target.value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const submit = (event) => {
        event.preventDefault();
        const next = {};
        if (!form.name.trim()) next.name = 'Vul uw naam in.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Vul een geldig e-mailadres in.';
        if (!form.message.trim()) next.message = 'Vul een bericht in.';
        setErrors(next);
        if (Object.keys(next).length) return;
        setSent(true);
    };

    return (
        <div className="tpl-skela-page is-no-hero">
            <section className="tpl-skela-section tpl-skela-page-start">
                <div className="tpl-skela-container">
                    <div className="tpl-skela-split">
                        <Reveal>
                            <p className="tpl-skela-eyebrow">Gegevens</p>
                            <h1 className="tpl-skela-section-heading">Bereikbaarheid</h1>
                            <p className="tpl-skela-lede">{page.formNote}</p>
                            <dl className="tpl-skela-facts" style={{ marginTop: 28 }}>
                                {content.phone ? (
                                    <div>
                                        <dt>Telefoon</dt>
                                        <dd>
                                            <a href={content.phoneHref}>{content.phone}</a>
                                        </dd>
                                    </div>
                                ) : null}
                                {content.email ? (
                                    <div>
                                        <dt>E-mail</dt>
                                        <dd>
                                            <a href={`mailto:${content.email}`}>{content.email}</a>
                                        </dd>
                                    </div>
                                ) : null}
                                <div>
                                    <dt>{page.siteLabel}</dt>
                                    <dd>
                                        <a href={content.siteUrl} target="_blank" rel="noreferrer">
                                            {page.siteValue}
                                        </a>
                                    </dd>
                                </div>
                                {content.facebookUrl ? (
                                    <div>
                                        <dt>Facebook</dt>
                                        <dd>
                                            <a
                                                href={content.facebookUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                facebook.com/skela.nl
                                            </a>
                                        </dd>
                                    </div>
                                ) : null}
                            </dl>
                            <div className="tpl-skela-actions" style={{ marginTop: 28 }}>
                                <a
                                    href={`#${content.ctaPath}`}
                                    className="tpl-skela-btn tpl-skela-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate(content.ctaPath);
                                    }}
                                >
                                    Start de offerteaanvraag
                                    <ArrowUpRight className="tpl-skela-btn-arrow" size={18} strokeWidth={2} />
                                </a>
                            </div>
                            <p className="tpl-skela-note">
                                Adres en certificeringen nog niet publiek — door eigenaar te bevestigen.
                            </p>
                        </Reveal>

                        <Reveal delay={90}>
                            {sent ? (
                                <div className="tpl-skela-success" role="status">
                                    <span className="tpl-skela-tag">
                                        <Check size={14} strokeWidth={2.5} /> Verstuurd (demo)
                                    </span>
                                    <h3 style={{ marginTop: 16 }}>Bericht ontvangen</h3>
                                    <p className="tpl-skela-lede">
                                        In de live versie sturen we een bevestiging. Voor een projectofferte
                                        gebruikt u bij voorkeur de offerte-flow.
                                    </p>
                                    <div className="tpl-skela-actions">
                                        <a
                                            href={`#${content.ctaPath}`}
                                            className="tpl-skela-btn tpl-skela-btn-primary"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate(content.ctaPath);
                                            }}
                                        >
                                            Naar offerte
                                            <ArrowUpRight size={18} />
                                        </a>
                                    </div>
                                </div>
                            ) : (
                                <form className="tpl-skela-form" onSubmit={submit} noValidate>
                                    <div className={`tpl-skela-field${errors.name ? ' is-error' : ''}`}>
                                        <label htmlFor="contact-name">Naam</label>
                                        <input
                                            id="contact-name"
                                            value={form.name}
                                            onChange={onChange('name')}
                                            autoComplete="name"
                                            required
                                        />
                                        {errors.name ? (
                                            <p className="tpl-skela-error">{errors.name}</p>
                                        ) : null}
                                    </div>
                                    <div className={`tpl-skela-field${errors.email ? ' is-error' : ''}`}>
                                        <label htmlFor="contact-email">E-mail</label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            value={form.email}
                                            onChange={onChange('email')}
                                            autoComplete="email"
                                            required
                                        />
                                        {errors.email ? (
                                            <p className="tpl-skela-error">{errors.email}</p>
                                        ) : null}
                                    </div>
                                    <div className={`tpl-skela-field${errors.message ? ' is-error' : ''}`}>
                                        <label htmlFor="contact-message">Bericht</label>
                                        <textarea
                                            id="contact-message"
                                            value={form.message}
                                            onChange={onChange('message')}
                                            required
                                        />
                                        {errors.message ? (
                                            <p className="tpl-skela-error">{errors.message}</p>
                                        ) : null}
                                    </div>
                                    <button type="submit" className="tpl-skela-btn tpl-skela-btn-primary">
                                        Versturen
                                        <ArrowUpRight className="tpl-skela-btn-arrow" size={18} />
                                    </button>
                                </form>
                            )}
                        </Reveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
