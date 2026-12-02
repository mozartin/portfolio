import Reveal from '../components/Reveal';
import HeroPolish from '../components/HeroPolish';
import { content } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-bloom-page">
            <section className="tpl-bloom-home-hero">
                <div className="tpl-bloom-container tpl-bloom-home-grid">
                    <div className="tpl-bloom-home-copy">
                        <p className="tpl-bloom-eyebrow">{home.eyebrow}</p>
                        <h1>{home.title}</h1>
                        <p className="tpl-bloom-lede">{home.lede}</p>
                        <div className="tpl-bloom-actions">
                            <a
                                href="#/builder"
                                className="tpl-bloom-btn tpl-bloom-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/builder');
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/services"
                                className="tpl-bloom-btn tpl-bloom-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/services');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                        <div className="tpl-bloom-pill-row">
                            {home.highlights.map((item) => (
                                <span key={item.label} className="tpl-bloom-pill">
                                    <strong>{item.label}</strong>
                                    {item.value}
                                </span>
                            ))}
                        </div>
                    </div>
                    <HeroPolish
                        hint={home.handHint}
                        image={home.heroImage}
                        alt={home.heroAlt}
                    />
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <div className="tpl-bloom-grid-2">
                            <div className="tpl-bloom-media tpl-bloom-media-gloss">
                                <img
                                    src={home.featured.image}
                                    alt={home.featured.alt}
                                    loading="lazy"
                                    width={1200}
                                    height={800}
                                />
                            </div>
                            <div>
                                <p className="tpl-bloom-eyebrow">{home.featured.eyebrow}</p>
                                <h2>{home.featured.title}</h2>
                                <p className="tpl-bloom-lede">{home.featured.body}</p>
                                <div className="tpl-bloom-actions">
                                    <a
                                        href="#/builder"
                                        className="tpl-bloom-btn tpl-bloom-btn-primary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/builder', { preset: home.featured.preset });
                                        }}
                                    >
                                        {home.featured.cta}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">In the atelier</p>
                        <h2>Quiet light. Glossy colour.</h2>
                    </Reveal>
                    <div className="tpl-bloom-moments" style={{ marginTop: 32 }}>
                        {home.moments.map((moment, index) => (
                            <Reveal key={moment.caption} as="figure" className="tpl-bloom-moment" delay={index * 80}>
                                <img src={moment.image} alt={moment.alt} loading="lazy" width={800} height={1000} />
                                <figcaption>{moment.caption}</figcaption>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <div className="tpl-bloom-grid-2">
                        {home.reviewsPreview.map((review, index) => (
                            <Reveal key={review.name} delay={index * 100}>
                                <article className="tpl-bloom-card tpl-bloom-card-jelly">
                                    <p className="tpl-bloom-quote">“{review.quote}”</p>
                                    <p className="tpl-bloom-quote-meta">
                                        <strong>{review.name}</strong>
                                        {review.meta}
                                    </p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal>
                        <div className="tpl-bloom-actions" style={{ justifyContent: 'center' }}>
                            <a
                                href="#/about"
                                className="tpl-bloom-btn tpl-bloom-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/about');
                                }}
                            >
                                Meet the masters
                            </a>
                            <a
                                href="#/book"
                                className="tpl-bloom-btn tpl-bloom-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book a set
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
