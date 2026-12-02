import Reveal from '../components/Reveal';
import { content, formatGbp } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;

    return (
        <div className="tpl-brass-page">
            <section className="tpl-brass-page-hero">
                <div className="tpl-brass-container tpl-brass-page-hero-grid">
                    <div>
                        <p className="tpl-brass-eyebrow">{services.eyebrow}</p>
                        <h1>{services.title}</h1>
                        <p className="tpl-brass-lede">{services.lede}</p>
                        <div className="tpl-brass-actions">
                            <a
                                href="#/book"
                                className="tpl-brass-btn tpl-brass-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.cta}
                            </a>
                        </div>
                    </div>
                    <div className="tpl-brass-media tpl-brass-media-frame tpl-brass-media-wide">
                        <img
                            src={services.heroImage}
                            alt={services.heroAlt}
                            width={1400}
                            height={933}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section">
                <div className="tpl-brass-container">
                    {services.categories.map((category, catIndex) => (
                        <Reveal key={category.id} delay={catIndex * 60}>
                            <div className="tpl-brass-service-block">
                                <h3>{category.name}</h3>
                                {category.items.map((item) => (
                                    <div key={item.name} className="tpl-brass-service-row">
                                        <div>
                                            <h4>{item.name}</h4>
                                            <p className="tpl-brass-body">{item.detail}</p>
                                        </div>
                                        <div className="tpl-brass-service-meta">
                                            <span className="tpl-brass-price">{formatGbp(item.price)}</span>
                                            <span className="tpl-brass-duration">{item.duration}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">FAQ</p>
                        <h2>Before you sit down</h2>
                    </Reveal>
                    <div className="tpl-brass-faq">
                        {services.faq.map((item) => (
                            <details key={item.q}>
                                <summary>{item.q}</summary>
                                <p>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
