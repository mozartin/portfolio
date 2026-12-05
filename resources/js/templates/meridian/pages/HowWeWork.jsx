import Reveal from '../components/Reveal';
import { content } from '../content';

export default function HowWeWork({ onNavigate }) {
    const page = content.howWeWork;

    return (
        <div className="tpl-meridian-page">
            <section className="tpl-meridian-hero tpl-meridian-hero-page">
                <div className="tpl-meridian-hero-media">
                    <img
                        src={page.heroImage}
                        alt={page.heroAlt}
                        width={1600}
                        height={1068}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-meridian-hero-shade" aria-hidden />
                <div className="tpl-meridian-container tpl-meridian-hero-copy">
                    <p className="tpl-meridian-hero-brand">Meridian</p>
                    <p className="tpl-meridian-eyebrow is-on-dark">{page.eyebrow}</p>
                    <h1>{page.title}</h1>
                    <p className="tpl-meridian-lede is-on-dark">{page.lede}</p>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">Process</p>
                            <h2>Four gates. No fog.</h2>
                            <p className="tpl-meridian-lede">
                                Every engagement follows the same discipline — so you always know
                                what happens next and what it costs.
                            </p>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-steps">
                        {page.steps.map((step, index) => (
                            <Reveal key={step.num} delay={index * 60}>
                                <article className="tpl-meridian-step">
                                    <span className="tpl-meridian-step-num">{step.num}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.body}</p>
                                    <span className="tpl-meridian-step-timing">{step.timing}</span>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-navy">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">{page.fees.eyebrow}</p>
                            <h2>{page.fees.title}</h2>
                            <p className="tpl-meridian-lede is-on-dark">{page.fees.body}</p>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-fee-grid">
                        {page.fees.models.map((model, index) => (
                            <Reveal key={model.id} delay={index * 50}>
                                <article className="tpl-meridian-fee">
                                    <h3>{model.name}</h3>
                                    <p>{model.detail}</p>
                                    <div className="tpl-meridian-fee-range">{model.range}</div>
                                    <div className="tpl-meridian-fee-note">{model.note}</div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-split">
                            <div>
                                <p className="tpl-meridian-eyebrow">Working principles</p>
                                <h2>How we keep trust intact.</h2>
                                <div className="tpl-meridian-principles" style={{ marginTop: 32 }}>
                                    {page.principles.map((item) => (
                                        <div key={item.title} className="tpl-meridian-principle">
                                            <h3>{item.title}</h3>
                                            <p>{item.body}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="tpl-meridian-media">
                                <img
                                    src={page.image}
                                    alt={page.imageAlt}
                                    loading="lazy"
                                    width={1600}
                                    height={1068}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-cta-band">
                            <div>
                                <hr className="tpl-meridian-rule" />
                                <h2>Ready for a strategy memo?</h2>
                                <p>
                                    Tell us about the matter. We will confirm fit, conflicts, and a
                                    written fee proposal before substantive work begins.
                                </p>
                            </div>
                            <a
                                href="#/consult"
                                className="tpl-meridian-btn tpl-meridian-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/consult');
                                }}
                            >
                                Request a consult
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
