import Reveal from '../components/Reveal';
import InkWipe from '../components/InkWipe';
import { content } from '../content';

function WavyLine() {
    return (
        <svg className="tpl-ink-wavy" viewBox="0 0 180 12" aria-hidden>
            <path d="M0 6 C20 0, 40 12, 60 6 S100 0, 120 6 160 12, 180 6" />
        </svg>
    );
}

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-ink-page">
            <section className="tpl-ink-home-hero">
                <div className="tpl-ink-home-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1600}
                        height={1067}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-ink-home-hero-shade" aria-hidden />
                <div className="tpl-ink-container">
                    <div className="tpl-ink-home-copy">
                        <p className="tpl-ink-eyebrow">{home.eyebrow}</p>
                        <p className="tpl-ink-brand-hero">{content.mark}</p>
                        <h1>{home.title}</h1>
                        <WavyLine />
                        <p className="tpl-ink-lede">{home.lede}</p>
                        <div className="tpl-ink-actions">
                            <a
                                href="#/artists"
                                className="tpl-ink-btn tpl-ink-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/artists');
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/book"
                                className="tpl-ink-btn tpl-ink-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-ink-section">
                <div className="tpl-ink-container">
                    <Reveal>
                        <div className="tpl-ink-pill-row" style={{ marginTop: 0, marginBottom: 48 }}>
                            {home.highlights.map((item) => (
                                <span key={item.label} className="tpl-ink-pill">
                                    <strong>{item.label}</strong>
                                    {item.value}
                                </span>
                            ))}
                        </div>
                        <p className="tpl-ink-eyebrow">Ink wipe</p>
                        <h2>Recent work, revealed.</h2>
                        <p className="tpl-ink-lede">
                            Scroll and the photos develop like wet ink across paper — no filters, just high-contrast
                            crops from the chair.
                        </p>
                    </Reveal>
                    <div className="tpl-ink-wipe-grid" style={{ marginTop: 32 }}>
                        {home.reveals.map((item) => (
                            <InkWipe
                                key={item.caption}
                                src={item.image}
                                alt={item.alt}
                                caption={item.caption}
                                delay={item.delay}
                            />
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
                                    src={home.story.image}
                                    alt={home.story.alt}
                                    loading="lazy"
                                    width={1400}
                                    height={933}
                                />
                            </div>
                            <div>
                                <p className="tpl-ink-eyebrow">{home.story.eyebrow}</p>
                                <h2>{home.story.title}</h2>
                                <div className="tpl-ink-line-accent" />
                                <p className="tpl-ink-lede">{home.story.body}</p>
                                <div className="tpl-ink-actions">
                                    <a
                                        href="#/about"
                                        className="tpl-ink-btn tpl-ink-btn-secondary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/about');
                                        }}
                                    >
                                        Meet the studio
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">From the chair</p>
                        <h2>Clients who sat still.</h2>
                    </Reveal>
                    <div className="tpl-ink-grid-3" style={{ marginTop: 32 }}>
                        {home.reviews.map((review, i) => (
                            <Reveal key={review.name} delay={i * 80}>
                                <blockquote className="tpl-ink-quote">
                                    <p>“{review.quote}”</p>
                                    <footer>
                                        {review.name} · {review.meta}
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <div
                            style={{
                                border: '1px solid var(--line)',
                                borderRadius: 'var(--radius-md)',
                                padding: 'var(--space-6)',
                                background:
                                    'linear-gradient(135deg, rgba(179,32,42,0.12), transparent 55%), var(--ink-lift)',
                            }}
                        >
                            <p className="tpl-ink-eyebrow">Next</p>
                            <h2>Ready when you are.</h2>
                            <p className="tpl-ink-lede">
                                Browse the flash wall, filter by artist style, or jump straight to a booking with
                                placement guidance built in.
                            </p>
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
                                    href="#/services"
                                    className="tpl-ink-btn tpl-ink-btn-secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/services');
                                    }}
                                >
                                    Pricing & aftercare
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
