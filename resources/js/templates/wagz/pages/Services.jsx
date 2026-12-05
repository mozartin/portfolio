import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="tpl-wagz-page">
            <section className="tpl-wagz-hero tpl-wagz-hero-page">
                <div className="tpl-wagz-hero-media">
                    <img
                        src={services.heroImage}
                        alt={services.heroAlt}
                        width={1800}
                        height={1100}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-wagz-hero-shade" aria-hidden />
                <div className="tpl-wagz-container tpl-wagz-hero-copy">
                    <p className="tpl-wagz-eyebrow is-on-dark">{services.eyebrow}</p>
                    <h1>{services.title}</h1>
                    <p className="tpl-wagz-lede is-on-dark">{services.lede}</p>
                </div>
            </section>

            {services.groups.map((group, groupIndex) => (
                <section
                    key={group.id}
                    className={`tpl-wagz-section${groupIndex % 2 === 1 ? ' tpl-wagz-section-mint' : ''}`}
                >
                    <div className="tpl-wagz-container">
                        <Reveal>
                            <div className="tpl-wagz-section-head">
                                <p className="tpl-wagz-eyebrow">Menu</p>
                                <h2>{group.title}</h2>
                            </div>
                        </Reveal>
                        <div className="tpl-wagz-service-list">
                            {group.items.map((item, index) => (
                                <Reveal key={item.name} delay={index * 50}>
                                    <article className="tpl-wagz-service-row">
                                        <div>
                                            <h3>{item.name}</h3>
                                            <p>{item.detail}</p>
                                        </div>
                                        <div className="tpl-wagz-service-meta">
                                            <strong>from {formatEur(item.from)}</strong>
                                            <span>{item.duration}</span>
                                        </div>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            <section className="tpl-wagz-section tpl-wagz-section-sun">
                <div className="tpl-wagz-container tpl-wagz-faq-layout">
                    <Reveal>
                        <div className="tpl-wagz-section-head">
                            <p className="tpl-wagz-eyebrow">FAQ</p>
                            <h2>Questions we hear at the door.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-faq">
                        {services.faq.map((item, index) => {
                            const open = openFaq === index;
                            return (
                                <div key={item.q} className={`tpl-wagz-faq-item${open ? ' is-open' : ''}`}>
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        onClick={() => setOpenFaq(open ? -1 : index)}
                                    >
                                        <span>{item.q}</span>
                                        <ChevronDown size={20} strokeWidth={2} aria-hidden />
                                    </button>
                                    {open ? <p>{item.a}</p> : null}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container tpl-wagz-inline-cta">
                    <Reveal>
                        <h2>Want an exact total for your pet?</h2>
                        <p className="tpl-wagz-lede">
                            The package calculator uses size, coat, and add-ons — then prefills booking.
                        </p>
                        <button
                            type="button"
                            className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle"
                            onClick={() => onNavigate('/packages')}
                        >
                            Open price calculator
                        </button>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
