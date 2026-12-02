import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about, artists } = content;

    return (
        <div className="tpl-ink-page">
            <section className="tpl-ink-page-hero">
                <div className="tpl-ink-page-hero-media">
                    <img
                        src={about.heroImage}
                        alt={about.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-ink-lede">{about.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section">
                <div className="tpl-ink-container">
                    <div className="tpl-ink-grid-3">
                        {about.values.map((value, i) => (
                            <Reveal key={value.title} delay={i * 70}>
                                <article className="tpl-ink-card">
                                    <h3>{value.title}</h3>
                                    <p className="tpl-ink-body">{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <div className="tpl-ink-grid-2">
                            <div className="tpl-ink-media tpl-ink-media-frame tpl-ink-media-wide">
                                <img
                                    src={about.image}
                                    alt={about.imageAlt}
                                    loading="lazy"
                                    width={1400}
                                    height={933}
                                />
                            </div>
                            <div>
                                <p className="tpl-ink-eyebrow">How we work</p>
                                <h2>{about.note.title}</h2>
                                <div className="tpl-ink-line-accent" />
                                <p className="tpl-ink-lede">{about.note.body}</p>
                                <p className="tpl-ink-mono" style={{ marginTop: 24, color: 'var(--grey)' }}>
                                    {content.address} · {content.hoursLabel}
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">Team</p>
                        <h2>The hands behind the ink.</h2>
                        <p className="tpl-ink-lede">
                            Full portfolios and the flash wall live on Artists & Flash — this is the short version.
                        </p>
                    </Reveal>
                    <div className="tpl-ink-grid-4" style={{ marginTop: 32 }}>
                        {artists.map((artist, i) => (
                            <Reveal key={artist.id} delay={i * 60}>
                                <article className="tpl-ink-artist-card">
                                    <img
                                        src={artist.image}
                                        alt={artist.alt}
                                        loading="lazy"
                                        width={800}
                                        height={1000}
                                    />
                                    <div className="tpl-ink-artist-meta">
                                        <span className="role">{artist.role}</span>
                                        <h3>{artist.name}</h3>
                                        <p className="tpl-ink-mono" style={{ color: 'var(--grey)' }}>
                                            {artist.years}
                                        </p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={120}>
                        <div className="tpl-ink-actions">
                            <a
                                href="#/artists"
                                className="tpl-ink-btn tpl-ink-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/artists');
                                }}
                            >
                                Artists & Flash
                            </a>
                            <a
                                href="#/book"
                                className="tpl-ink-btn tpl-ink-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book a session
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
