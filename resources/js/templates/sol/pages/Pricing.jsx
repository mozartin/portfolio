import { Check } from 'lucide-react';
import { useState } from 'react';
import { content } from '../content';

export default function Pricing({ onNavigate }) {
    const { pricing } = content;
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="tpl-sol-page">
            <section className="tpl-sol-page-hero">
                <div className="tpl-sol-container tpl-sol-page-hero-grid">
                    <div>
                        <p className="tpl-sol-eyebrow">{pricing.eyebrow}</p>
                        <h1>{pricing.title}</h1>
                        <p className="tpl-sol-lede">{pricing.lede}</p>
                    </div>
                    <div className="tpl-sol-media tpl-sol-arch">
                        <img
                            src={pricing.heroImage}
                            alt={pricing.heroAlt}
                            width={1200}
                            height={960}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <p className="tpl-sol-eyebrow">{pricing.plansEyebrow}</p>
                    <h2>{pricing.plansTitle}</h2>
                    <div className="tpl-sol-grid-3" style={{ marginTop: 32 }}>
                        {pricing.plans.map((plan) => (
                            <article
                                key={plan.id}
                                className={`tpl-sol-card tpl-sol-plan${
                                    plan.featured ? ' is-featured' : ''
                                }`}
                            >
                                {plan.featured ? (
                                    <span className="tpl-sol-plan-badge">Most loved</span>
                                ) : null}
                                <h3>{plan.name}</h3>
                                <div className="tpl-sol-price">
                                    <strong>{plan.price}</strong>
                                    <span>{plan.unit}</span>
                                </div>
                                <p className="tpl-sol-body">{plan.blurb}</p>
                                <ul>
                                    {plan.features.map((f) => (
                                        <li key={f}>
                                            <Check size={18} strokeWidth={2.2} aria-hidden />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href="#/book"
                                    className={`tpl-sol-btn ${
                                        plan.featured
                                            ? 'tpl-sol-btn-primary'
                                            : 'tpl-sol-btn-secondary'
                                    }`}
                                    style={{ marginTop: 8 }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/book');
                                    }}
                                >
                                    {plan.cta}
                                </a>
                            </article>
                        ))}
                    </div>
                    <p className="tpl-sol-body" style={{ marginTop: 24 }}>
                        {pricing.packsNote}
                    </p>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <p className="tpl-sol-eyebrow">{pricing.classListEyebrow}</p>
                    <h2>{pricing.classListTitle}</h2>
                    <div style={{ marginTop: 32, display: 'grid', gap: 16 }}>
                        {pricing.classes.map((cls) => (
                            <article key={cls.name} className="tpl-sol-class-row">
                                <div>
                                    <h3>{cls.name}</h3>
                                    <p className="tpl-sol-body">{cls.body}</p>
                                </div>
                                <div className="tpl-sol-meta-row">
                                    <span className="tpl-sol-tag">{cls.type}</span>
                                    <span className="tpl-sol-tag tpl-sol-tag-warm">
                                        {cls.level}
                                    </span>
                                    <span className="tpl-sol-tag">{cls.duration}</span>
                                </div>
                                <strong
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 'var(--text-xl)',
                                    }}
                                >
                                    {cls.price}
                                </strong>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <p className="tpl-sol-eyebrow">{pricing.faqEyebrow}</p>
                    <h2>{pricing.faqTitle}</h2>
                    <div className="tpl-sol-faq" style={{ marginTop: 16, maxWidth: 720 }}>
                        {pricing.faqs.map((item, index) => (
                            <details
                                key={item.q}
                                open={openFaq === index}
                                onToggle={(e) => {
                                    if (e.target.open) setOpenFaq(index);
                                }}
                            >
                                <summary>
                                    {item.q}
                                    <span aria-hidden>+</span>
                                </summary>
                                <p>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
