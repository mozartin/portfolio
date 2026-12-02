import Reveal from '../components/Reveal';
import { content } from '../content';

export default function HowTherapyWorks({ onNavigate }) {
    const { how } = content;

    return (
        <div className="tpl-stille-page">
            <section className="tpl-stille-page-hero">
                <div className="tpl-stille-container tpl-stille-page-hero-grid is-reverse">
                    <div className="tpl-stille-media tpl-stille-media-wide">
                        <img src={how.heroImage} alt={how.heroAlt} width={1400} height={933} />
                    </div>
                    <div>
                        <p className="tpl-stille-eyebrow">{how.eyebrow}</p>
                        <h1>{how.title}</h1>
                        <p className="tpl-stille-lede">{how.lede}</p>
                        <div className="tpl-stille-actions">
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.cta}
                            </a>
                            <a
                                href="#how-faq"
                                className="tpl-stille-btn tpl-stille-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('how-faq')?.scrollIntoView({
                                        behavior: 'smooth',
                                    });
                                }}
                            >
                                Read the FAQ
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">First session</p>
                        <h2>{how.timelineTitle}</h2>
                    </Reveal>
                    <div className="tpl-stille-timeline">
                        {how.timeline.map((step, index) => (
                            <Reveal key={step.time} delay={index * 50}>
                                <article className="tpl-stille-timeline-item">
                                    <p className="tpl-stille-timeline-time">{step.time}</p>
                                    <div>
                                        <h3>{step.title}</h3>
                                        <p>{step.body}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">Approaches</p>
                        <h2>{how.approachesTitle}</h2>
                    </Reveal>
                    <div className="tpl-stille-approach-grid">
                        {how.approaches.map((item, index) => (
                            <Reveal key={item.name} delay={index * 60}>
                                <article className="tpl-stille-approach">
                                    <h3>{item.name}</h3>
                                    <p>{item.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container tpl-stille-grid-2" style={{ alignItems: 'start' }}>
                    <Reveal>
                        <p className="tpl-stille-eyebrow">Privacy</p>
                        <h2>{how.confidentialityTitle}</h2>
                        <ul className="tpl-stille-list-plain">
                            {how.confidentiality.map((line) => (
                                <li key={line.slice(0, 32)}>{line}</li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal delay={80}>
                        <p className="tpl-stille-eyebrow">The frame</p>
                        <h2>{how.expectTitle}</h2>
                        <ul className="tpl-stille-list-plain">
                            {how.expect.map((line) => (
                                <li key={line.slice(0, 32)}>{line}</li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            <section id="how-faq" className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">FAQ</p>
                        <h2>{how.faqTitle}</h2>
                    </Reveal>
                    <div className="tpl-stille-faq">
                        {how.faq.map((item) => (
                            <details key={item.q} className="tpl-stille-faq-item">
                                <summary>{item.q}</summary>
                                <div className="tpl-stille-faq-body">
                                    <p>{item.a}</p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <div className="tpl-stille-banner">
                            <div>
                                <h2>{how.ctaTitle}</h2>
                                <p>{how.ctaBody}</p>
                            </div>
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.cta}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
