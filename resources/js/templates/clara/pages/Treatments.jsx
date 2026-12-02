import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ComfortScale from '../components/ComfortScale';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

function TreatmentCard({ item, open, onToggle, onNavigate }) {
    return (
        <article className={`tpl-clara-treatment${open ? ' is-open' : ''}`}>
            <button
                type="button"
                className="tpl-clara-treatment-head"
                aria-expanded={open}
                onClick={onToggle}
            >
                <div className="tpl-clara-treatment-thumb">
                    <img src={item.image} alt="" width={240} height={180} loading="lazy" />
                </div>
                <div className="tpl-clara-treatment-summary">
                    <span className="tpl-clara-pill">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.detail}</p>
                    <div className="tpl-clara-treatment-meta">
                        <span>
                            From <strong>{formatEur(item.priceFrom)}</strong>
                        </span>
                        <span>{item.duration}</span>
                        <ComfortScale level={item.comfort} compact />
                    </div>
                </div>
                <ChevronDown className="tpl-clara-treatment-chevron" size={22} strokeWidth={1.75} aria-hidden />
            </button>

            {open ? (
                <div className="tpl-clara-treatment-body">
                    <ComfortScale level={item.comfort} />
                    <div className="tpl-clara-faq-list">
                        {item.faqs.map((faq) => (
                            <details key={faq.q} className="tpl-clara-faq">
                                <summary>{faq.q}</summary>
                                <p>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                    <div className="tpl-clara-actions">
                        <button
                            type="button"
                            className="tpl-clara-btn tpl-clara-btn-primary"
                            onClick={() => onNavigate('/book', { service: item.id })}
                        >
                            Book {item.name}
                        </button>
                        <button
                            type="button"
                            className="tpl-clara-btn tpl-clara-btn-secondary"
                            onClick={() => onNavigate('/smile-studio')}
                        >
                            Preview in Smile Studio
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
        <div className="tpl-clara-page">
            <section className="tpl-clara-page-hero">
                <div className="tpl-clara-page-hero-media">
                    <img
                        src={treatments.heroImage}
                        alt={treatments.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-clara-container">
                    <Reveal>
                        <p className="tpl-clara-eyebrow">{treatments.eyebrow}</p>
                        <h1>{treatments.title}</h1>
                        <p className="tpl-clara-lede">{treatments.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-legend">
                            <p className="tpl-clara-eyebrow">Comfort scale</p>
                            <div className="tpl-clara-legend-row">
                                {treatments.comfortLegend.map((item) => (
                                    <div key={item.level} className="tpl-clara-legend-item">
                                        <ComfortScale level={item.level} compact />
                                        <span>
                                            {item.level} · {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    <div className="tpl-clara-treatment-list">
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
        </div>
    );
}
