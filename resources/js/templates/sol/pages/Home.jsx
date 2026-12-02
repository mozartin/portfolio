import Reveal from '../components/Reveal';
import Newsletter from '../components/Newsletter';
import { content } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-sol-page">
            <section className="tpl-sol-home-hero">
                <div className="tpl-sol-home-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1920}
                        height={1280}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-sol-home-hero-veil" aria-hidden />
                <div className="tpl-sol-container tpl-sol-home-hero-inner">
                    <div className="tpl-sol-home-copy">
                        <p className="tpl-sol-brand-mark">Sól</p>
                        <p className="tpl-sol-eyebrow">{home.eyebrow}</p>
                        <h1>{home.title}</h1>
                        <p className="tpl-sol-lede">{home.lede}</p>
                        <div className="tpl-sol-actions">
                            <a
                                href="#/schedule"
                                className="tpl-sol-btn tpl-sol-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/schedule');
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/pricing"
                                className="tpl-sol-btn tpl-sol-btn-hero-ghost"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/pricing');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{home.pillarsEyebrow}</p>
                        <h2>{home.pillarsTitle}</h2>
                        <p className="tpl-sol-lede">{home.pillarsLede}</p>
                    </Reveal>
                    <div className="tpl-sol-grid-4 tpl-sol-pillar-grid">
                        {home.pillars.map((pillar, index) => (
                            <Reveal key={pillar.id} delay={index * 70}>
                                <article className="tpl-sol-pillar">
                                    <div className="tpl-sol-media tpl-sol-pillar-photo">
                                        <img
                                            src={pillar.image}
                                            alt={pillar.alt}
                                            loading="lazy"
                                            width={800}
                                            height={600}
                                        />
                                    </div>
                                    <div className="tpl-sol-pillar-body">
                                        <div className="tpl-sol-pillar-meta">
                                            <span>{pillar.label}</span>
                                            <span>{pillar.time}</span>
                                        </div>
                                        <h3>{pillar.title}</h3>
                                        <p className="tpl-sol-pillar-text">{pillar.body}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{home.classesEyebrow}</p>
                        <h2>{home.classesTitle}</h2>
                        <p className="tpl-sol-lede">{home.classesLede}</p>
                    </Reveal>
                    <div className="tpl-sol-grid-3" style={{ marginTop: 32 }}>
                        {home.featuredClasses.map((cls, index) => (
                            <Reveal key={cls.name} delay={index * 80}>
                                <article className="tpl-sol-card tpl-sol-feature-card">
                                    <div className="tpl-sol-media">
                                        <img
                                            src={cls.image}
                                            alt={cls.alt}
                                            loading="lazy"
                                            width={900}
                                            height={620}
                                        />
                                    </div>
                                    <div className="tpl-sol-feature-body">
                                        <h3>{cls.name}</h3>
                                        <div className="tpl-sol-meta-row">
                                            <span className="tpl-sol-tag">{cls.type}</span>
                                            <span className="tpl-sol-tag tpl-sol-tag-warm">
                                                {cls.level}
                                            </span>
                                            <span className="tpl-sol-tag">{cls.duration}</span>
                                        </div>
                                        <p className="tpl-sol-body">{cls.body}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <div className="tpl-sol-actions">
                        <a
                            href="#/pricing"
                            className="tpl-sol-btn tpl-sol-btn-secondary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/pricing');
                            }}
                        >
                            See full roster & pricing
                        </a>
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{home.galleryEyebrow}</p>
                        <h2>{home.galleryTitle}</h2>
                    </Reveal>
                    <div className="tpl-sol-gallery" style={{ marginTop: 32 }}>
                        {home.gallery.map((item, index) => (
                            <Reveal key={item.src} delay={(index % 3) * 60}>
                                <div className="tpl-sol-media tpl-sol-arch">
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        loading="lazy"
                                        width={900}
                                        height={1125}
                                    />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <div className="tpl-sol-retreat">
                            <div>
                                <p className="tpl-sol-eyebrow">{home.retreatEyebrow}</p>
                                <h2>{home.retreatTitle}</h2>
                                <p className="tpl-sol-lede" style={{ marginTop: 12 }}>
                                    {home.retreatBody}
                                </p>
                                <div className="tpl-sol-actions">
                                    <a
                                        href="#/book"
                                        className="tpl-sol-btn tpl-sol-btn-primary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/book');
                                        }}
                                    >
                                        {home.retreatCta}
                                    </a>
                                </div>
                            </div>
                            <div className="tpl-sol-media tpl-sol-arch">
                                <img
                                    src={home.retreatImage}
                                    alt={home.retreatAlt}
                                    loading="lazy"
                                    width={1000}
                                    height={800}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{home.testimonialsEyebrow}</p>
                        <h2>{home.testimonialsTitle}</h2>
                    </Reveal>
                    <div className="tpl-sol-grid-3" style={{ marginTop: 32 }}>
                        {home.testimonials.map((item, index) => (
                            <Reveal key={item.name} delay={index * 80}>
                                <blockquote className="tpl-sol-card tpl-sol-card-quiet">
                                    <p className="tpl-sol-quote">“{item.quote}”</p>
                                    <footer className="tpl-sol-quote-meta">
                                        <strong>{item.name}</strong>
                                        <span>{item.meta}</span>
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section">
                <div className="tpl-sol-container">
                    <Reveal>
                        <Newsletter />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
