import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-clara-page">
            <section className="tpl-clara-page-hero">
                <div className="tpl-clara-page-hero-media">
                    <img
                        src={about.heroImage}
                        alt={about.heroAlt}
                        width={1800}
                        height={1202}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-clara-container">
                    <Reveal>
                        <p className="tpl-clara-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-clara-lede">{about.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-split">
                            <div className="tpl-clara-media tpl-clara-media-round">
                                <img
                                    src={about.story.image}
                                    alt={about.story.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1089}
                                />
                            </div>
                            <div>
                                <h2>{about.story.title}</h2>
                                <p className="tpl-clara-lede">{about.story.body}</p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-ice">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">Clinicians</p>
                            <h2>Your care team.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-clara-doctor-grid">
                        {about.doctors.map((doc, index) => (
                            <Reveal key={doc.id} delay={index * 80}>
                                <article className="tpl-clara-doctor">
                                    <div className="tpl-clara-doctor-media">
                                        <img
                                            src={doc.image}
                                            alt={doc.alt}
                                            loading="lazy"
                                            width={1000}
                                            height={1250}
                                        />
                                    </div>
                                    <div className="tpl-clara-doctor-body">
                                        <h3>{doc.name}</h3>
                                        <p className="tpl-clara-role">{doc.role}</p>
                                        <p>{doc.bio}</p>
                                        <span className="tpl-clara-pill">{doc.focus}</span>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">Principles</p>
                            <h2>How we practise.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-clara-value-grid">
                        {about.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 60}>
                                <article className="tpl-clara-value">
                                    <h3>{value.title}</h3>
                                    <p>{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-mint">
                <div className="tpl-clara-container">
                    <div className="tpl-clara-tech-strip">
                        {about.techStrip.map((item, index) => (
                            <Reveal key={item.title} delay={index * 50}>
                                <article>
                                    <h3>{item.title}</h3>
                                    <p>{item.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <div className="tpl-clara-actions" style={{ marginTop: 48, justifyContent: 'center' }}>
                        <button
                            type="button"
                            className="tpl-clara-btn tpl-clara-btn-navy"
                            onClick={() => onNavigate('/book')}
                        >
                            Book with the team
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
