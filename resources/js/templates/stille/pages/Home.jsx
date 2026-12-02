import Reveal from '../components/Reveal';
import BreathingCircle from '../components/BreathingCircle';
import WeatherSelector from '../components/WeatherSelector';
import { content } from '../content';

export default function Home({ onNavigate, onWeatherSelect }) {
    const { home } = content;

    return (
        <div className="tpl-stille-page">
            <section className="tpl-stille-home-hero">
                <div className="tpl-stille-container tpl-stille-home-grid">
                    <div className="tpl-stille-home-copy">
                        <p className="tpl-stille-eyebrow">{home.eyebrow}</p>
                        <h1>{home.title}</h1>
                        <p className="tpl-stille-lede">{home.lede}</p>
                        <div className="tpl-stille-actions">
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/how-therapy-works"
                                className="tpl-stille-btn tpl-stille-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/how-therapy-works');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                    </div>
                    <BreathingCircle />
                </div>
            </section>

            <WeatherSelector onSelect={onWeatherSelect} />

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">{home.areasEyebrow}</p>
                        <h2>{home.areasTitle}</h2>
                        <p className="tpl-stille-lede">{home.areasLede}</p>
                    </Reveal>
                    <div className="tpl-stille-grid-4" style={{ marginTop: 32 }}>
                        {home.areas.map((area, index) => (
                            <Reveal key={area.id} delay={index * 70}>
                                <article className="tpl-stille-area tpl-stille-card">
                                    <div className="tpl-stille-media">
                                        <img
                                            src={area.image}
                                            alt={area.alt}
                                            loading="lazy"
                                            width={800}
                                            height={640}
                                        />
                                    </div>
                                    <h3>{area.title}</h3>
                                    <p>{area.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">{home.testimonialEyebrow}</p>
                        <h2>{home.testimonialTitle}</h2>
                    </Reveal>
                    <div className="tpl-stille-grid-3" style={{ marginTop: 32 }}>
                        {home.testimonials.map((item, index) => (
                            <Reveal key={item.name} delay={index * 80}>
                                <blockquote className="tpl-stille-card">
                                    <p className="tpl-stille-quote">“{item.quote}”</p>
                                    <footer className="tpl-stille-quote-meta">
                                        <strong>{item.name}</strong>
                                        <span>{item.meta}</span>
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">{home.blogEyebrow}</p>
                        <h2>{home.blogTitle}</h2>
                    </Reveal>
                    <div className="tpl-stille-grid-3" style={{ marginTop: 32 }}>
                        {home.posts.map((post, index) => (
                            <Reveal key={post.title} delay={index * 70}>
                                <article className="tpl-stille-post tpl-stille-card">
                                    <div className="tpl-stille-media">
                                        <img
                                            src={post.image}
                                            alt={post.alt}
                                            loading="lazy"
                                            width={900}
                                            height={618}
                                        />
                                    </div>
                                    <span className="tpl-stille-tag">{post.tag}</span>
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                </article>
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
                                <h2>{home.introBanner.title}</h2>
                                <p>{home.introBanner.body}</p>
                            </div>
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-clay"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.introBanner.cta}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
