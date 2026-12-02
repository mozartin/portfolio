import Reveal from '../components/Reveal';
import FindYourCut from '../components/FindYourCut';
import BeforeAfter from '../components/BeforeAfter';
import { content } from '../content';

export default function Home({ onNavigate, initialShape }) {
    const { home, compare } = content;

    return (
        <div className="tpl-brass-page">
            <section className="tpl-brass-home-hero">
                <div className="tpl-brass-home-hero-media" aria-hidden={false}>
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1600}
                        height={1067}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-brass-home-hero-shade" aria-hidden />
                <div className="tpl-brass-pole" aria-hidden />
                <div className="tpl-brass-container">
                    <div className="tpl-brass-home-copy">
                        <p className="tpl-brass-eyebrow">
                            {home.eyebrow}
                        </p>
                        <h1>{home.title}</h1>
                        <p className="tpl-brass-lede">{home.lede}</p>
                        <div className="tpl-brass-actions">
                            <a
                                href="#find-cut"
                                className="tpl-brass-btn tpl-brass-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('find-cut')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/services"
                                className="tpl-brass-btn tpl-brass-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/services');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                        <div className="tpl-brass-pill-row">
                            {home.highlights.map((item) => (
                                <span key={item.label} className="tpl-brass-pill">
                                    <strong>{item.label}</strong>
                                    {item.value}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section">
                <div className="tpl-brass-container">
                    <Reveal>
                        <div className="tpl-brass-grid-2">
                            <div className="tpl-brass-media tpl-brass-media-frame tpl-brass-media-wide">
                                <img
                                    src={home.story.image}
                                    alt={home.story.alt}
                                    loading="lazy"
                                    width={1400}
                                    height={933}
                                />
                            </div>
                            <div>
                                <p className="tpl-brass-eyebrow">{home.story.eyebrow}</p>
                                <h2>{home.story.title}</h2>
                                <hr className="tpl-brass-rule" />
                                <p className="tpl-brass-lede">{home.story.body}</p>
                                <div className="tpl-brass-actions">
                                    <a
                                        href="#/about"
                                        className="tpl-brass-btn tpl-brass-btn-secondary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/about');
                                        }}
                                    >
                                        Meet the barbers
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-brass-section" id="find-cut" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">Signature</p>
                        <h2>Find your cut</h2>
                        <p className="tpl-brass-lede">
                            Pick the face shape closest to yours. We suggest three cuts with real photos — then
                            book the matching service in one tap.
                        </p>
                    </Reveal>
                    <Reveal delay={80}>
                        <FindYourCut onNavigate={onNavigate} initialShape={initialShape} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <div className="tpl-brass-grid-2">
                            <div>
                                <p className="tpl-brass-eyebrow">{compare.eyebrow}</p>
                                <h2>{compare.title}</h2>
                                <p className="tpl-brass-lede">{compare.lede}</p>
                            </div>
                            <BeforeAfter />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">In the chair</p>
                        <h2>Steel, steam, brass.</h2>
                    </Reveal>
                    <div className="tpl-brass-moments" style={{ marginTop: 32 }}>
                        {home.moments.map((moment, index) => (
                            <Reveal
                                key={moment.caption}
                                as="figure"
                                className="tpl-brass-moment"
                                delay={index * 80}
                            >
                                <img
                                    src={moment.image}
                                    alt={moment.alt}
                                    loading="lazy"
                                    width={800}
                                    height={1000}
                                />
                                <figcaption>{moment.caption}</figcaption>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">From the chairs</p>
                        <h2>What regulars say</h2>
                    </Reveal>
                    <div className="tpl-brass-reviews" style={{ marginTop: 32 }}>
                        {home.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 80}>
                                <article className="tpl-brass-review">
                                    <blockquote>“{review.quote}”</blockquote>
                                    <footer>
                                        <strong>{review.name}</strong>
                                        <span>{review.meta}</span>
                                    </footer>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={120}>
                        <div className="tpl-brass-actions">
                            <a
                                href="#/book"
                                className="tpl-brass-btn tpl-brass-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.cta}
                            </a>
                            <a
                                href="#/styles"
                                className="tpl-brass-btn tpl-brass-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/styles');
                                }}
                            >
                                Browse the lookbook
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
