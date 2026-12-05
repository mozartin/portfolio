import CursorLight from '../components/CursorLight';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-eclat-page">
            <section className="tpl-eclat-page-hero">
                <div className="tpl-eclat-page-hero-media">
                    <img
                        src={about.heroImage}
                        alt={about.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-eclat-container">
                    <Reveal>
                        <p className="tpl-eclat-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-eclat-lede">{about.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-split">
                            <CursorLight>
                                <div className="tpl-eclat-media">
                                    <img
                                        src={about.portrait}
                                        alt={about.portraitAlt}
                                        loading="lazy"
                                        width={900}
                                        height={1125}
                                    />
                                </div>
                            </CursorLight>
                            <div>
                                <p className="tpl-eclat-eyebrow">Biography</p>
                                <h2>Clinical honesty. Champagne calm.</h2>
                                {about.bio.map((paragraph) => (
                                    <p key={paragraph.slice(0, 24)} className="tpl-eclat-lede">
                                        {paragraph}
                                    </p>
                                ))}
                                <div className="tpl-eclat-cred-grid">
                                    {about.credentials.map((cred) => (
                                        <div key={cred.title} className="tpl-eclat-cred">
                                            <strong>{cred.title}</strong>
                                            <span>{cred.detail}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section tpl-eclat-section-champagne">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-split is-reverse">
                            <div>
                                <p className="tpl-eclat-eyebrow">{about.studio.eyebrow}</p>
                                <h2>{about.studio.title}</h2>
                                <p className="tpl-eclat-lede">{about.studio.body}</p>
                                <div className="tpl-eclat-actions">
                                    <button
                                        type="button"
                                        className="tpl-eclat-btn tpl-eclat-btn-primary"
                                        onClick={() => onNavigate('/book')}
                                    >
                                        Book with Élise
                                    </button>
                                </div>
                            </div>
                            <div className="tpl-eclat-media is-wide">
                                <img
                                    src={about.studio.image}
                                    alt={about.studio.alt}
                                    loading="lazy"
                                    width={1400}
                                    height={960}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-split">
                            <div className="tpl-eclat-media is-wide">
                                <img
                                    src={about.certificatesImage}
                                    alt={about.certificatesAlt}
                                    loading="lazy"
                                    width={1400}
                                    height={960}
                                />
                            </div>
                            <div>
                                <p className="tpl-eclat-eyebrow">Studio practice</p>
                                <h2>Notes, light, and unfinished shelves.</h2>
                                <p className="tpl-eclat-lede">
                                    Credentials live in the protocol — not on a trophy wall. What you will see is
                                    a quiet desk, consistent photography light, and a shelf edited down to what
                                    survives post-needling skin.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section tpl-eclat-section-espresso">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-section-head">
                            <p className="tpl-eclat-eyebrow is-on-dark">How we work</p>
                            <h2>Three promises we keep.</h2>
                        </div>
                        <div className="tpl-eclat-value-grid">
                            {about.values.map((value) => (
                                <article key={value.title} className="tpl-eclat-value">
                                    <h3>{value.title}</h3>
                                    <p>{value.body}</p>
                                </article>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
