import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;

    return (
        <div className="tpl-ink-page">
            <section className="tpl-ink-page-hero">
                <div className="tpl-ink-page-hero-media">
                    <img
                        src={services.heroImage}
                        alt={services.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">{services.eyebrow}</p>
                        <h1>{services.title}</h1>
                        <p className="tpl-ink-lede">{services.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section">
                <div className="tpl-ink-container">
                    <div className="tpl-ink-grid-3">
                        {services.tiers.map((tier, i) => (
                            <Reveal key={tier.name} delay={i * 70}>
                                <article className="tpl-ink-card">
                                    <h3>{tier.name}</h3>
                                    <p className="tpl-ink-price">{tier.price}</p>
                                    <p className="tpl-ink-body">{tier.detail}</p>
                                    <ul className="tpl-ink-list">
                                        {tier.includes.map((line) => (
                                            <li key={line}>{line}</li>
                                        ))}
                                    </ul>
                                    <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                                        <a
                                            href="#/book"
                                            className="tpl-ink-btn tpl-ink-btn-secondary"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate('/book', {
                                                    service:
                                                        tier.name === 'Flash piece'
                                                            ? 'flash'
                                                            : tier.name === 'Custom small'
                                                              ? 'custom-small'
                                                              : 'custom-large',
                                                });
                                            }}
                                        >
                                            Book this
                                        </a>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">Hourly guides</p>
                        <h2>Artist rates for custom work.</h2>
                        <p className="tpl-ink-lede">
                            Quoted after consult. Minimums apply for small placements — we’ll say so before you sit.
                        </p>
                    </Reveal>
                    <div className="tpl-ink-grid-4" style={{ marginTop: 32 }}>
                        {services.hourly.map((row, i) => (
                            <Reveal key={row.artist} delay={i * 60}>
                                <div className="tpl-ink-card">
                                    <h3 style={{ fontSize: 'var(--text-md)' }}>{row.artist}</h3>
                                    <p className="tpl-ink-price">{row.rate}</p>
                                    <p className="tpl-ink-mono" style={{ color: 'var(--grey)' }}>
                                        {row.note}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <div className="tpl-ink-grid-2">
                            <div>
                                <p className="tpl-ink-eyebrow">{services.aftercare.eyebrow}</p>
                                <h2>{services.aftercare.title}</h2>
                                <div className="tpl-ink-line-accent" />
                                <div style={{ display: 'grid', gap: 24, marginTop: 24 }}>
                                    {services.aftercare.steps.map((step, i) => (
                                        <div key={step.title}>
                                            <p className="tpl-ink-mono" style={{ color: 'var(--blood)' }}>
                                                0{i + 1}
                                            </p>
                                            <h3 style={{ marginTop: 8 }}>{step.title}</h3>
                                            <p className="tpl-ink-body" style={{ marginTop: 8 }}>
                                                {step.body}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="tpl-ink-media tpl-ink-media-frame tpl-ink-media-wide">
                                <img
                                    src={services.aftercare.image}
                                    alt={services.aftercare.alt}
                                    loading="lazy"
                                    width={1200}
                                    height={800}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">FAQ</p>
                        <h2>Age, deposit, healing.</h2>
                    </Reveal>
                    <div className="tpl-ink-faq" style={{ marginTop: 24 }}>
                        {services.faq.map((item) => (
                            <details key={item.q}>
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
