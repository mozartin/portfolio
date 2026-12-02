import { ArrowRight } from 'lucide-react';
import FreshTicker from '../components/FreshTicker';
import LoyaltyCard from '../components/LoyaltyCard';
import OpenBadge from '../components/OpenBadge';
import Reveal from '../components/Reveal';
import RotatingBadge from '../components/RotatingBadge';
import { content, formatEur } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-bb-page">
            <FreshTicker />

            <section className="tpl-bb-hero tpl-bb-hero-home">
                <div className="tpl-bb-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-bb-hero-shade" aria-hidden />
                <div className="tpl-bb-container tpl-bb-hero-copy">
                    <p className="tpl-bb-hero-brand">Butter &amp; Bean</p>
                    <p className="tpl-bb-eyebrow is-on-dark">{home.eyebrow}</p>
                    <h1>
                        Butter on the counter.
                        <span className="tpl-bb-wavy-wrap">
                            {' '}
                            Beans in the hopper.
                            <svg className="tpl-bb-wavy" viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden>
                                <path d="M0 8 Q40 0 80 8 T160 8 T240 8 T320 8" fill="none" stroke="currentColor" strokeWidth="3" />
                            </svg>
                        </span>
                    </h1>
                    <p className="tpl-bb-lede is-on-dark">{home.lede}</p>
                    <div className="tpl-bb-actions">
                        <a
                            href="#/menu"
                            className="tpl-bb-btn tpl-bb-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/menu');
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/menu"
                            className="tpl-bb-btn tpl-bb-btn-ghost"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/menu');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                </div>
                <RotatingBadge className="tpl-bb-hero-badge" />
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">{home.specials.eyebrow}</p>
                            <h2>{home.specials.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-bb-specials">
                        {home.specials.items.map((item, index) => (
                            <Reveal key={item.name} delay={index * 90}>
                                <article className="tpl-bb-special-card">
                                    <div className="tpl-bb-special-media">
                                        <img src={item.image} alt={item.alt} loading="lazy" width={800} height={640} />
                                        <span className="tpl-bb-sticker" style={{ '--rot': `${-6 + index * 5}deg` }}>
                                            {item.tag}
                                        </span>
                                    </div>
                                    <div className="tpl-bb-special-body">
                                        <h3>{item.name}</h3>
                                        <p>{item.detail}</p>
                                        <strong>{formatEur(item.price)}</strong>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-butter">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-split">
                            <div className="tpl-bb-media tpl-bb-media-overlap">
                                <img
                                    src={home.storyTeaser.image}
                                    alt={home.storyTeaser.alt}
                                    loading="lazy"
                                    width={1200}
                                    height={900}
                                />
                                <span className="tpl-bb-sticker tpl-bb-sticker-lg" style={{ '--rot': '8deg' }}>
                                    Since 2022
                                </span>
                            </div>
                            <div>
                                <p className="tpl-bb-eyebrow">{home.storyTeaser.eyebrow}</p>
                                <h2>{home.storyTeaser.title}</h2>
                                <p className="tpl-bb-lede">{home.storyTeaser.body}</p>
                                <a
                                    href="#/about"
                                    className="tpl-bb-btn tpl-bb-btn-secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/about');
                                    }}
                                >
                                    {home.storyTeaser.cta}
                                    <ArrowRight size={18} aria-hidden />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">{home.gallery.eyebrow}</p>
                            <h2>{home.gallery.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-bb-ig-grid">
                        {home.gallery.items.map((item, index) => (
                            <Reveal key={item.alt} delay={index * 60} className="tpl-bb-ig-cell">
                                <img src={item.image} alt={item.alt} loading="lazy" width={600} height={600} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-cream">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-split tpl-bb-split-loyalty">
                        <Reveal>
                            <div>
                                <p className="tpl-bb-eyebrow">{home.loyalty.eyebrow}</p>
                                <h2>{home.loyalty.title}</h2>
                                <p className="tpl-bb-lede">{home.loyalty.body}</p>
                            </div>
                        </Reveal>
                        <Reveal delay={120}>
                            <LoyaltyCard />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-reviews">
                        {home.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 100}>
                                <blockquote className="tpl-bb-quote-card">
                                    <p>“{review.quote}”</p>
                                    <footer>
                                        <strong>{review.name}</strong>
                                        <span>{review.meta}</span>
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-espresso">
                <div className="tpl-bb-container tpl-bb-visit-band">
                    <Reveal>
                        <div>
                            <div className="tpl-bb-visit-top">
                                <p className="tpl-bb-eyebrow is-on-dark">Find us</p>
                                <OpenBadge />
                            </div>
                            <h2 className="is-on-dark">Twijnstraat 48, Utrecht</h2>
                            <p className="tpl-bb-lede is-on-dark">{content.hoursShort}</p>
                            <a
                                href="#/contact"
                                className="tpl-bb-btn tpl-bb-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/contact');
                                }}
                            >
                                Plan your visit
                            </a>
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <div className="tpl-bb-media tpl-bb-media-round">
                            <img
                                src={content.home.gallery.items[4].image}
                                alt="Café dining room with soft daylight"
                                loading="lazy"
                                width={900}
                                height={700}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
