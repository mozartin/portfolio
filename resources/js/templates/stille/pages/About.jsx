import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-stille-page">
            <section className="tpl-stille-page-hero">
                <div className="tpl-stille-container tpl-stille-page-hero-grid">
                    <div>
                        <p className="tpl-stille-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-stille-lede">{about.lede}</p>
                    </div>
                    <div className="tpl-stille-media tpl-stille-media-portrait">
                        <img
                            src={about.heroImage}
                            alt={about.heroAlt}
                            width={1200}
                            height={1500}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container tpl-stille-grid-2">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">The practice</p>
                        <h2>Why Stille exists.</h2>
                        {about.story.map((para) => (
                            <p
                                key={para.slice(0, 24)}
                                className="tpl-stille-body"
                                style={{ marginTop: 16 }}
                            >
                                {para}
                            </p>
                        ))}
                    </Reveal>
                    <Reveal delay={80}>
                        <div className="tpl-stille-media">
                            <img
                                src={about.roomImage}
                                alt={about.roomAlt}
                                loading="lazy"
                                width={1400}
                                height={933}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container tpl-stille-grid-2">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">Background</p>
                        <h2>{about.credentialsTitle}</h2>
                        <div className="tpl-stille-cred-list">
                            {about.credentials.map((item) => (
                                <div key={item.label}>
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <p className="tpl-stille-eyebrow">Method</p>
                        <h2>{about.approachTitle}</h2>
                        <p className="tpl-stille-lede">{about.approachBody}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">Values</p>
                        <h2>What I hold in the room.</h2>
                    </Reveal>
                    <div style={{ marginTop: 24, maxWidth: '48rem' }}>
                        {about.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 60}>
                                <div className="tpl-stille-value">
                                    <h3>{value.title}</h3>
                                    <p>{value.body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <div className="tpl-stille-banner">
                            <div>
                                <h2>If this feels like the right room.</h2>
                                <p>
                                    Book a first session, or start with a free intro call. Either
                                    way, we go at a pace that respects your nervous system.
                                </p>
                            </div>
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-clay"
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
