import Reveal from '../components/Reveal';
import { content, formatEuro } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;

    return (
        <div className="tpl-bloom-page">
            <section className="tpl-bloom-page-hero">
                <div className="tpl-bloom-container tpl-bloom-page-hero-grid">
                    <div>
                        <p className="tpl-bloom-eyebrow">{services.eyebrow}</p>
                        <h1>{services.title}</h1>
                        <p className="tpl-bloom-lede">{services.lede}</p>
                        <div className="tpl-bloom-actions">
                            <a
                                href="#/book"
                                className="tpl-bloom-btn tpl-bloom-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book from the menu
                            </a>
                            <a
                                href="#/builder"
                                className="tpl-bloom-btn tpl-bloom-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/builder');
                                }}
                            >
                                Or design a custom set
                            </a>
                        </div>
                    </div>
                    <div className="tpl-bloom-media tpl-bloom-media-gloss">
                        <img
                            src={services.heroImage}
                            alt={services.heroAlt}
                            width={1200}
                            height={800}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    {services.categories.map((category, catIndex) => (
                        <Reveal key={category.id} className="tpl-bloom-menu-block" delay={catIndex * 40}>
                            <div className="tpl-bloom-menu-head">
                                <h2>{category.name}</h2>
                            </div>
                            {category.items.map((item) => (
                                <div key={item.name} className="tpl-bloom-service-row">
                                    <h3>{item.name}</h3>
                                    <p>{item.detail}</p>
                                    <span className="tpl-bloom-service-meta">{item.duration}</span>
                                    <span className="tpl-bloom-price">{formatEuro(item.price)}</span>
                                </div>
                            ))}
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <div className="tpl-bloom-grid-2 tpl-bloom-card tpl-bloom-card-jelly tpl-bloom-card-static">
                            <div>
                                <p className="tpl-bloom-eyebrow">Gifting</p>
                                <h2>{services.gift.title}</h2>
                                <p className="tpl-bloom-lede">{services.gift.body}</p>
                                <div className="tpl-bloom-pill-row">
                                    {services.gift.amounts.map((amount) => (
                                        <span key={amount} className="tpl-bloom-pill">
                                            <strong>{formatEuro(amount)}</strong>
                                            digital or card
                                        </span>
                                    ))}
                                </div>
                                <div className="tpl-bloom-actions">
                                    <a
                                        href="#/book"
                                        className="tpl-bloom-btn tpl-bloom-btn-primary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/book');
                                        }}
                                    >
                                        {services.gift.cta}
                                    </a>
                                </div>
                            </div>
                            <div className="tpl-bloom-media">
                                <img
                                    src={services.gift.image}
                                    alt={services.gift.alt}
                                    loading="lazy"
                                    width={1200}
                                    height={1800}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">FAQ</p>
                        <h2>Before you book</h2>
                    </Reveal>
                    <div className="tpl-bloom-faq" style={{ marginTop: 32 }}>
                        {services.faq.map((item, index) => (
                            <Reveal key={item.q} delay={index * 60} as="div">
                                <details>
                                    <summary>{item.q}</summary>
                                    <p>{item.a}</p>
                                </details>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
