import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-bloom-page">
            <section className="tpl-bloom-page-hero">
                <div className="tpl-bloom-container tpl-bloom-page-hero-grid">
                    <div>
                        <p className="tpl-bloom-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-bloom-lede">{about.lede}</p>
                        <div className="tpl-bloom-actions">
                            <a
                                href="#/book"
                                className="tpl-bloom-btn tpl-bloom-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book with a master
                            </a>
                        </div>
                    </div>
                    <div className="tpl-bloom-media tpl-bloom-media-gloss">
                        <img
                            src={about.heroImage}
                            alt={about.heroAlt}
                            width={1200}
                            height={800}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <div className="tpl-bloom-grid-2">
                            <div>
                                <p className="tpl-bloom-eyebrow">Our craft</p>
                                <h2>{about.story.title}</h2>
                                {about.story.body.map((paragraph) => (
                                    <p key={paragraph.slice(0, 24)} className="tpl-bloom-body">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                            <div className="tpl-bloom-media">
                                <img
                                    src={about.story.image}
                                    alt={about.story.alt}
                                    loading="lazy"
                                    width={1200}
                                    height={1200}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">Masters</p>
                        <h2>Who holds your hands</h2>
                    </Reveal>
                    <div className="tpl-bloom-grid-3" style={{ marginTop: 32 }}>
                        {about.masters.map((master, index) => (
                            <Reveal key={master.name} delay={index * 90}>
                                <article className="tpl-bloom-master tpl-bloom-card tpl-bloom-card-jelly">
                                    <img
                                        src={master.image}
                                        alt={`${master.name}, ${master.role}`}
                                        loading="lazy"
                                        width={800}
                                        height={1000}
                                    />
                                    <div>
                                        <h3>{master.name}</h3>
                                        <p className="tpl-bloom-master-role">{master.role}</p>
                                        <p className="tpl-bloom-body">{master.bio}</p>
                                        <span className="tpl-bloom-chip">{master.specialty}</span>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">How we work</p>
                        <h2>Standards we keep</h2>
                    </Reveal>
                    <div className="tpl-bloom-grid-3" style={{ marginTop: 32 }}>
                        {about.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 80}>
                                <article className="tpl-bloom-card tpl-bloom-card-static" style={{ height: '100%' }}>
                                    <h3>{value.title}</h3>
                                    <p className="tpl-bloom-body">{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">Reviews</p>
                        <h2>From the chair</h2>
                    </Reveal>
                    <div className="tpl-bloom-grid-2" style={{ marginTop: 32 }}>
                        {about.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 70}>
                                <article className="tpl-bloom-card">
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
                                href="#/builder"
                                className="tpl-bloom-btn tpl-bloom-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/builder');
                                }}
                            >
                                Try the Builder
                            </a>
                            <a
                                href="#/book"
                                className="tpl-bloom-btn tpl-bloom-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book a visit
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
