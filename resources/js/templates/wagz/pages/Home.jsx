import { ArrowRight, HeartHandshake, Sparkles, Timer } from 'lucide-react';
import BeforeAfter from '../components/BeforeAfter';
import HeroBubbles from '../components/HeroBubbles';
import Reveal from '../components/Reveal';
import WashCycle from '../components/WashCycle';
import { content, formatEur } from '../content';

const POINT_ICONS = [HeartHandshake, Timer, Sparkles];

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-wagz-page">
            <section className="tpl-wagz-hero tpl-wagz-hero-home">
                <div className="tpl-wagz-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-wagz-hero-shade" aria-hidden />
                <HeroBubbles />
                <div className="tpl-wagz-container tpl-wagz-hero-copy">
                    <p className="tpl-wagz-hero-brand">{home.brand}</p>
                    <p className="tpl-wagz-eyebrow is-on-dark">{home.eyebrow}</p>
                    <h1>{home.title}</h1>
                    <p className="tpl-wagz-lede is-on-dark">{home.lede}</p>
                    <div className="tpl-wagz-actions">
                        <a
                            href="#/packages"
                            className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/packages');
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/services"
                            className="tpl-wagz-btn tpl-wagz-btn-ghost"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/services');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                </div>
            </section>

            <WashCycle />

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-split">
                            <div className="tpl-wagz-media tpl-wagz-media-round">
                                <img
                                    src={home.promise.image}
                                    alt={home.promise.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1100}
                                />
                            </div>
                            <div>
                                <p className="tpl-wagz-eyebrow">{home.promise.eyebrow}</p>
                                <h2>{home.promise.title}</h2>
                                <p className="tpl-wagz-lede">{home.promise.body}</p>
                                <ul className="tpl-wagz-point-list">
                                    {home.promise.points.map((point, index) => {
                                        const Icon = POINT_ICONS[index] || Sparkles;
                                        return (
                                            <li key={point.title}>
                                                <span className="tpl-wagz-point-icon" aria-hidden>
                                                    <Icon size={20} strokeWidth={1.75} />
                                                </span>
                                                <div>
                                                    <strong>{point.title}</strong>
                                                    <p>{point.body}</p>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-section-mint">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-section-head">
                            <p className="tpl-wagz-eyebrow">Popular starts</p>
                            <h2>Three clear ways into the salon.</h2>
                            <p className="tpl-wagz-lede">
                                Honest from-prices. Build a precise total on the Packages page when you’re ready.
                            </p>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-card-grid">
                        {home.featured.map((item, index) => (
                            <Reveal key={item.id} delay={index * 80}>
                                <article className="tpl-wagz-card">
                                    <div className="tpl-wagz-card-media">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            width={1000}
                                            height={800}
                                        />
                                    </div>
                                    <div className="tpl-wagz-card-body">
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                        <div className="tpl-wagz-card-meta">
                                            <strong>from {formatEur(item.priceFrom)}</strong>
                                            <span>{item.duration}</span>
                                        </div>
                                        <button
                                            type="button"
                                            className="tpl-wagz-text-link"
                                            onClick={() => onNavigate('/packages')}
                                        >
                                            Price this package <ArrowRight size={16} strokeWidth={2} />
                                        </button>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-section-head is-center">
                            <p className="tpl-wagz-eyebrow">{home.compare.eyebrow}</p>
                            <h2>{home.compare.title}</h2>
                            <p className="tpl-wagz-lede">{home.compare.body}</p>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-compare-grid">
                        {home.compare.pairs.map((pair, index) => (
                            <Reveal key={pair.id} delay={index * 100}>
                                <BeforeAfter pair={pair} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-section-sun">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-section-head">
                            <p className="tpl-wagz-eyebrow">{home.reviews.eyebrow}</p>
                            <h2>{home.reviews.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-review-grid">
                        {home.reviews.items.map((item, index) => (
                            <Reveal key={item.name} delay={index * 80}>
                                <blockquote className="tpl-wagz-review">
                                    <p>“{item.quote}”</p>
                                    <footer>
                                        <img src={item.image} alt="" width={200} height={200} loading="lazy" />
                                        <div>
                                            <strong>{item.name}</strong>
                                            <span>{item.pet}</span>
                                        </div>
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-cta-band">
                <div className="tpl-wagz-container tpl-wagz-cta-inner">
                    <Reveal>
                        <h2>{home.ctaBand.title}</h2>
                        <p className="tpl-wagz-lede is-on-dark">{home.ctaBand.body}</p>
                        <div className="tpl-wagz-actions">
                            <a
                                href="#/packages"
                                className="tpl-wagz-btn tpl-wagz-btn-sunny tpl-wagz-btn-wiggle"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/packages');
                                }}
                            >
                                {home.ctaBand.primary}
                            </a>
                            <a
                                href="#/book"
                                className="tpl-wagz-btn tpl-wagz-btn-ghost"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.ctaBand.secondary}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
