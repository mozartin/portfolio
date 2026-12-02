import { useState } from 'react';
import Reveal from '../components/Reveal';
import DarkroomImage from '../components/DarkroomImage';
import FilmStrip from '../components/FilmStrip';
import Lightbox from '../components/Lightbox';
import { content } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;
    const [filmIndex, setFilmIndex] = useState(null);

    return (
        <div className="tpl-lumen-page">
            <section className="tpl-lumen-home-hero">
                <div className="tpl-lumen-home-hero-media">
                    <DarkroomImage
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1200}
                        eager
                        developDelay={280}
                        tag="Developing…"
                    />
                </div>
                <div className="tpl-lumen-home-copy">
                    <p className="tpl-lumen-eyebrow">{home.eyebrow}</p>
                    <h1>{home.title}</h1>
                    <p className="tpl-lumen-lede">{home.lede}</p>
                    <div className="tpl-lumen-actions">
                        <a
                            href="#film-reel"
                            className="tpl-lumen-btn tpl-lumen-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('film-reel')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/packages"
                            className="tpl-lumen-btn tpl-lumen-btn-secondary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/packages');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                    <div className="tpl-lumen-home-aside">
                        <DarkroomImage
                            src={home.heroAside}
                            alt={home.heroAsideAlt}
                            width={600}
                            height={800}
                            tag="Exposure"
                        />
                        <p>Images begin as latent exposures — dim, soft — then develop as you meet them.</p>
                    </div>
                </div>
            </section>

            <div id="film-reel">
                <FilmStrip
                    frames={home.film}
                    title="The reel"
                    onOpen={(index) => setFilmIndex(index)}
                />
            </div>

            <section className="tpl-lumen-section">
                <div className="tpl-lumen-container">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">Series</p>
                        <h2>Portfolio in three chapters.</h2>
                        <p className="tpl-lumen-lede">
                            Each series is a case study — contact sheet, film strip, and the frames that define the
                            work.
                        </p>
                    </Reveal>
                    <div className="tpl-lumen-series-grid" style={{ marginTop: 48 }}>
                        {home.seriesPreview.map((item, i) => (
                            <Reveal key={item.slug} delay={i * 80}>
                                <button
                                    type="button"
                                    className="tpl-lumen-series-card"
                                    data-cursor="view"
                                    onClick={() => onNavigate('/series', { series: item.slug })}
                                >
                                    <DarkroomImage
                                        src={item.image}
                                        alt={item.alt}
                                        width={900}
                                        height={1125}
                                        tag={item.label}
                                    />
                                    <p className="label">{item.label}</p>
                                    <h3>{item.title}</h3>
                                    <p className="meta">{item.count}</p>
                                </button>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <div className="tpl-lumen-press">
                            <p className="tpl-lumen-eyebrow">{home.press.eyebrow}</p>
                            <h2>{home.press.title}</h2>
                            <div className="tpl-lumen-press-logos">
                                {home.press.logos.map((logo) => (
                                    <span key={logo}>{logo}</span>
                                ))}
                            </div>
                            <blockquote className="tpl-lumen-quote">
                                <p>“{home.press.quote.text}”</p>
                                <cite>{home.press.quote.attribution}</cite>
                            </blockquote>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">Clients</p>
                        <h2>Words from the other side of the lens.</h2>
                    </Reveal>
                    <div className="tpl-lumen-testi-grid" style={{ marginTop: 40 }}>
                        {home.testimonials.map((item, i) => (
                            <Reveal key={item.name} delay={i * 90}>
                                <article className="tpl-lumen-testi">
                                    <p>“{item.quote}”</p>
                                    <footer>
                                        <strong>{item.name}</strong> · {item.meta}
                                    </footer>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={120}>
                        <div className="tpl-lumen-actions">
                            <a
                                href="#/inquiry"
                                className="tpl-lumen-btn tpl-lumen-btn-accent"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/inquiry');
                                }}
                            >
                                Start an inquiry
                            </a>
                            <a
                                href="#/about"
                                className="tpl-lumen-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/about');
                                }}
                            >
                                Meet Elena
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>

            {filmIndex !== null ? (
                <Lightbox
                    frames={home.film}
                    index={filmIndex}
                    onClose={() => setFilmIndex(null)}
                    onChange={setFilmIndex}
                />
            ) : null}
        </div>
    );
}
