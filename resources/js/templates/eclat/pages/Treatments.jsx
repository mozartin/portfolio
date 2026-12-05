import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

function TreatmentCard({ item, open, onToggle, onNavigate }) {
    return (
        <article className={`tpl-eclat-treatment${open ? ' is-open' : ''}`}>
            <button
                type="button"
                className="tpl-eclat-treatment-head"
                aria-expanded={open}
                onClick={onToggle}
            >
                <div className="tpl-eclat-treatment-thumb">
                    <img src={item.image} alt="" width={240} height={240} loading="lazy" />
                </div>
                <div className="tpl-eclat-treatment-summary">
                    <span className="tpl-eclat-pill">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.detail}</p>
                    <div className="tpl-eclat-treatment-meta">
                        <span>
                            From <strong>{formatEur(item.priceFrom)}</strong>
                        </span>
                        <span>{item.duration}</span>
                        <span>Downtime · {item.downtime}</span>
                    </div>
                </div>
                <ChevronDown className="tpl-eclat-treatment-chevron" size={22} strokeWidth={1.75} aria-hidden />
            </button>

            {open ? (
                <div className="tpl-eclat-treatment-body">
                    <div className="tpl-eclat-detail-block">
                        <h4>What it does</h4>
                        <p>{item.does}</p>
                    </div>
                    <div className="tpl-eclat-detail-block">
                        <h4>Who it&apos;s for</h4>
                        <p>{item.forWhom}</p>
                    </div>
                    <div className="tpl-eclat-detail-block">
                        <h4>Downtime</h4>
                        <p>{item.downtime}</p>
                    </div>
                    <div className="tpl-eclat-detail-block">
                        <h4>From price</h4>
                        <p>
                            {formatEur(item.priceFrom)} · {item.duration}
                        </p>
                    </div>
                    <div className="tpl-eclat-faq-list" style={{ gridColumn: '1 / -1' }}>
                        {item.faqs.map((faq) => (
                            <details key={faq.q} className="tpl-eclat-faq">
                                <summary>{faq.q}</summary>
                                <p>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                    <div className="tpl-eclat-actions">
                        <button
                            type="button"
                            className="tpl-eclat-btn tpl-eclat-btn-primary"
                            onClick={() => onNavigate('/book', { service: item.id })}
                        >
                            Book {item.name}
                        </button>
                        <button
                            type="button"
                            className="tpl-eclat-btn tpl-eclat-btn-secondary"
                            onClick={() => onNavigate('/skin-ritual')}
                        >
                            Match via Skin Ritual
                        </button>
                    </div>
                </div>
            ) : null}
        </article>
    );
}

export default function Treatments({ onNavigate }) {
    const { treatments } = content;
    const [openId, setOpenId] = useState(treatments.items[0]?.id);

    return (
        <div className="tpl-eclat-page">
            <section className="tpl-eclat-page-hero">
                <div className="tpl-eclat-page-hero-media">
                    <img
                        src={treatments.heroImage}
                        alt={treatments.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-eclat-container">
                    <Reveal>
                        <p className="tpl-eclat-eyebrow">{treatments.eyebrow}</p>
                        <h1>{treatments.title}</h1>
                        <p className="tpl-eclat-lede">{treatments.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <div className="tpl-eclat-treatment-list">
                        {treatments.items.map((item, index) => (
                            <Reveal key={item.id} delay={index * 40}>
                                <TreatmentCard
                                    item={item}
                                    open={openId === item.id}
                                    onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                                    onNavigate={onNavigate}
                                />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-eclat-section tpl-eclat-section-champagne">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <p className="tpl-eclat-eyebrow">Not sure where to start?</p>
                        <h2>Let the Skin Ritual choose with you.</h2>
                        <p className="tpl-eclat-lede">
                            Four questions compose a treatment, home care, frequency, and from-price — then you
                            can book the exact recommendation.
                        </p>
                        <div className="tpl-eclat-actions">
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-primary"
                                onClick={() => onNavigate('/skin-ritual')}
                            >
                                Open Skin Ritual
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
