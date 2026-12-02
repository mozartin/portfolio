import Reveal from '../components/Reveal';
import DarkroomImage from '../components/DarkroomImage';
import { content, formatGbp } from '../content';

export default function Packages({ onNavigate }) {
    const { packages: pkg } = content;

    return (
        <div className="tpl-lumen-page">
            <section className="tpl-lumen-page-hero">
                <div className="tpl-lumen-page-hero-copy">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">{pkg.eyebrow}</p>
                        <h1>{pkg.title}</h1>
                        <p className="tpl-lumen-lede">{pkg.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-lumen-page-hero-media">
                    <DarkroomImage
                        src={pkg.heroImage}
                        alt={pkg.heroAlt}
                        width={1600}
                        height={1067}
                        eager
                        tag="Rate card"
                    />
                </div>
            </section>

            <section className="tpl-lumen-section">
                <div className="tpl-lumen-container">
                    <div className="tpl-lumen-pkg-grid">
                        {pkg.items.map((item, i) => (
                            <Reveal key={item.id} delay={i * 70}>
                                <article className={`tpl-lumen-pkg${item.featured ? ' is-featured' : ''}`}>
                                    <div className="tpl-lumen-pkg-top">
                                        <h3>{item.name}</h3>
                                        <span className="tpl-lumen-pkg-price">{formatGbp(item.price)}</span>
                                    </div>
                                    <p className="tpl-lumen-pkg-duration">{item.duration}</p>
                                    <p className="tpl-lumen-body">{item.detail}</p>
                                    <ul>
                                        {item.includes.map((line) => (
                                            <li key={line}>{line}</li>
                                        ))}
                                    </ul>
                                    <a
                                        href="#/inquiry"
                                        className={`tpl-lumen-btn ${
                                            item.featured ? 'tpl-lumen-btn-accent' : 'tpl-lumen-btn-secondary'
                                        }`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/inquiry');
                                        }}
                                    >
                                        Inquire about {item.name.toLowerCase()}
                                    </a>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">Add-ons</p>
                        <h2>Optional extras.</h2>
                    </Reveal>
                    <div className="tpl-lumen-addons" style={{ marginTop: 32 }}>
                        {pkg.addons.map((item, i) => (
                            <Reveal key={item.name} delay={i * 60}>
                                <div className="tpl-lumen-addon">
                                    <strong>{item.name}</strong>
                                    <span>{formatGbp(item.price)}</span>
                                    <small>{item.note}</small>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">FAQ</p>
                        <h2>Before you write.</h2>
                    </Reveal>
                    <div className="tpl-lumen-faq" style={{ marginTop: 24 }}>
                        {pkg.faq.map((item) => (
                            <details key={item.q} className="tpl-lumen-faq-item">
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
