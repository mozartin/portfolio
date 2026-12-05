import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const page = content.about;

    return (
        <div className="tpl-meridian-page">
            <section className="tpl-meridian-hero tpl-meridian-hero-page">
                <div className="tpl-meridian-hero-media">
                    <img
                        src={page.heroImage}
                        alt={page.heroAlt}
                        width={1600}
                        height={1067}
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
                        <div className="tpl-meridian-split">
                            <div className="tpl-meridian-media">
                                <img
                                    src={page.story.image}
                                    alt={page.story.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1067}
                                />
                            </div>
                            <div>
                                <p className="tpl-meridian-eyebrow">Origin</p>
                                <h2>{page.story.title}</h2>
                                <p className="tpl-meridian-lede">{page.story.body}</p>
                                <p className="tpl-meridian-body" style={{ marginTop: 24 }}>
                                    Chambers on the Keizersgracht. Hearings across the Netherlands
                                    and, with local counsel, wherever the contract seat requires.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">Partners & counsel</p>
                            <h2>The people on your file.</h2>
                            <p className="tpl-meridian-lede">
                                You will know who owns the matter on day one — and that person stays
                                on the file until it closes.
                            </p>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-team-grid">
                        {page.team.map((person, index) => (
                            <Reveal key={person.id} delay={index * 60}>
                                <article className="tpl-meridian-partner">
                                    <div className="tpl-meridian-partner-media">
                                        <img
                                            src={person.image}
                                            alt={person.alt}
                                            loading="lazy"
                                            width={600}
                                            height={800}
                                        />
                                    </div>
                                    <div className="tpl-meridian-partner-body">
                                        <h3>{person.name}</h3>
                                        <span className="tpl-meridian-partner-role">{person.role}</span>
                                        <p>{person.bio}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">Values</p>
                            <h2>What we refuse to dilute.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-values">
                        {page.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 50}>
                                <article className="tpl-meridian-value">
                                    <h3>{value.title}</h3>
                                    <p>{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-navy">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-cta-band" style={{ background: 'transparent', border: 0, padding: 0 }}>
                            <div>
                                <hr className="tpl-meridian-rule" />
                                <h2>Meet the partner who would own your matter.</h2>
                                <p>
                                    Request a consult and we will match you to the right desk —
                                    disputes, advisory, employment, or cross-border.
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
                                Book a consult
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
