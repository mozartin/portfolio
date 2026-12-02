import { useMemo, useState } from 'react';
import Reveal from '../components/Reveal';
import DarkroomImage from '../components/DarkroomImage';
import FilmStrip from '../components/FilmStrip';
import ContactSheet from '../components/ContactSheet';
import Lightbox from '../components/Lightbox';
import { content } from '../content';

const ORDER = ['weddings', 'portraits', 'commercial'];

export default function Series({ onNavigate, initialSeries }) {
    const { series } = content;
    const start = ORDER.includes(initialSeries) ? initialSeries : 'weddings';
    const [active, setActive] = useState(start);
    const [filmIndex, setFilmIndex] = useState(null);

    const current = useMemo(() => series.items[active], [active, series.items]);

    const select = (slug) => {
        setActive(slug);
        setFilmIndex(null);
        onNavigate('/series', { series: slug, replace: true });
    };

    return (
        <div className="tpl-lumen-page">
            <section className="tpl-lumen-page-hero">
                <div className="tpl-lumen-page-hero-copy">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">{series.eyebrow}</p>
                        <h1>{series.title}</h1>
                        <p className="tpl-lumen-lede">{series.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-lumen-page-hero-media">
                    <DarkroomImage
                        src={series.heroImage}
                        alt={series.heroAlt}
                        width={1600}
                        height={900}
                        eager
                        tag="Contact sheet"
                    />
                </div>
            </section>

            <section className="tpl-lumen-section">
                <div className="tpl-lumen-container">
                    <div className="tpl-lumen-series-tabs" role="tablist" aria-label="Portfolio series">
                        {ORDER.map((slug) => (
                            <button
                                key={slug}
                                type="button"
                                role="tab"
                                aria-selected={active === slug}
                                className={`tpl-lumen-series-tab${active === slug ? ' is-active' : ''}`}
                                onClick={() => select(slug)}
                            >
                                {series.items[slug].label}
                            </button>
                        ))}
                    </div>

                    <Reveal key={active}>
                        <p className="tpl-lumen-eyebrow">{current.label}</p>
                        <h2>{current.title}</h2>
                        <p className="tpl-lumen-lede">{current.lede}</p>
                        <dl className="tpl-lumen-series-meta">
                            <div>
                                <dt>Years</dt>
                                <dd>{current.meta.year}</dd>
                            </div>
                            <div>
                                <dt>Locations</dt>
                                <dd>{current.meta.locations}</dd>
                            </div>
                            <div>
                                <dt>Approach</dt>
                                <dd>{current.meta.approach}</dd>
                            </div>
                        </dl>

                        <div className="tpl-lumen-case-hero">
                            <DarkroomImage
                                src={current.hero}
                                alt={current.heroAlt}
                                width={1800}
                                height={771}
                                tag={current.subtitle}
                            />
                        </div>
                    </Reveal>
                </div>

                <FilmStrip
                    key={`film-${active}`}
                    frames={current.frames}
                    title={`${current.label} reel`}
                    onOpen={(index) => setFilmIndex(index)}
                />

                <div className="tpl-lumen-container" style={{ paddingTop: 64 }}>
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">Contact sheet</p>
                        <h2>Open any frame.</h2>
                        <p className="tpl-lumen-lede">
                            Keyboard arrows navigate the lightbox. Each frame carries camera, lens, and location —
                            the EXIF of the story.
                        </p>
                    </Reveal>
                    <div style={{ marginTop: 32 }}>
                        <ContactSheet key={`sheet-${active}`} frames={current.frames} />
                    </div>
                    <div className="tpl-lumen-actions" style={{ marginTop: 48 }}>
                        <a
                            href="#/inquiry"
                            className="tpl-lumen-btn tpl-lumen-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/inquiry');
                            }}
                        >
                            Book this series
                        </a>
                        <a
                            href="#/packages"
                            className="tpl-lumen-link"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/packages');
                            }}
                        >
                            View packages
                        </a>
                    </div>
                </div>
            </section>

            {filmIndex !== null ? (
                <Lightbox
                    frames={current.frames}
                    index={filmIndex}
                    onClose={() => setFilmIndex(null)}
                    onChange={setFilmIndex}
                />
            ) : null}
        </div>
    );
}
