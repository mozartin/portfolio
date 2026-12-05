import { Droplets, Shield, Sparkles } from 'lucide-react';
import BeforeAfter from '../components/BeforeAfter';
import CursorLight from '../components/CursorLight';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

const POINT_ICONS = [Shield, Sparkles, Droplets];

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-eclat-page">
            <CursorLight className="tpl-eclat-hero">
                <div className="tpl-eclat-hero-media">
                    <div className="tpl-eclat-hero-mask">
                        <img
                            src={home.heroImage}
                            alt={home.heroAlt}
                            width={1800}
                            height={1200}
                            fetchpriority="high"
                        />
                    </div>
                </div>
                <div className="tpl-eclat-hero-shade" aria-hidden />
                <div className="tpl-eclat-container tpl-eclat-hero-copy">
                    <p className="tpl-eclat-hero-brand">Éclat</p>
                    <p className="tpl-eclat-eyebrow is-on-dark">{home.eyebrow}</p>
                    <h1>{home.title}</h1>
                    <p className="tpl-eclat-lede is-on-dark">{home.lede}</p>
                    <div className="tpl-eclat-actions">
                        <a
                            href="#/skin-ritual"
                            className="tpl-eclat-btn tpl-eclat-btn-gold"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/skin-ritual');
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/treatments"
                            className="tpl-eclat-btn tpl-eclat-btn-ghost"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/treatments');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                </div>
            </CursorLight>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-split">
                            <CursorLight>
                                <div className="tpl-eclat-media">
                                    <img
                                        src={home.promise.image}
                                        alt={home.promise.alt}
                                        loading="lazy"
                                        width={1600}
                                        height={2000}
                                    />
                                </div>
                            </CursorLight>
                            <div>
                                <p className="tpl-eclat-eyebrow">{home.promise.eyebrow}</p>
                                <h2>{home.promise.title}</h2>
                                <p className="tpl-eclat-lede">{home.promise.body}</p>
                                <ul className="tpl-eclat-point-list">
                                    {home.promise.points.map((point, index) => {
                                        const Icon = POINT_ICONS[index] || Sparkles;
                                        return (
                                            <li key={point.title}>
                                                <span className="tpl-eclat-point-icon" aria-hidden>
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

            <section className="tpl-eclat-section tpl-eclat-section-champagne">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-section-head">
                            <p className="tpl-eclat-eyebrow">Featured treatments</p>
                            <h2>Begin where most skin begins.</h2>
                            <p className="tpl-eclat-lede">
                                Three clear entry points — each with from-price, duration, and honest downtime.
                            </p>
                        </div>
                    </Reveal>
                    <div className="tpl-eclat-card-grid">
                        {home.featured.map((item, index) => (
                            <Reveal key={item.id} delay={index * 80}>
                                <article className="tpl-eclat-card">
                                    <div className="tpl-eclat-card-media">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            width={800}
                                            height={640}
                                        />
                                    </div>
                                    <div className="tpl-eclat-card-body">
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                        <div className="tpl-eclat-card-meta">
                                            <span>
                                                From <strong>{formatEur(item.priceFrom)}</strong>
                                            </span>
                                            <span>{item.duration}</span>
                                            <span>{item.downtime}</span>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal>
                        <div className="tpl-eclat-actions">
                            <button
                                type="button"
                                className="tpl-eclat-btn tpl-eclat-btn-primary"
                                onClick={() => onNavigate('/treatments')}
                            >
                                Full treatment menu
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-section-head">
                            <p className="tpl-eclat-eyebrow">{home.results.eyebrow}</p>
                            <h2>{home.results.title}</h2>
                            <p className="tpl-eclat-lede">{home.results.lede}</p>
                        </div>
                    </Reveal>
                    <Reveal>
                        <div className="tpl-eclat-compare-wrap is-pair">
                            {home.results.pairs.map((pair) => (
                                <BeforeAfter key={pair.id} {...pair} />
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section tpl-eclat-section-champagne">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-section-head">
                            <p className="tpl-eclat-eyebrow">{home.products.eyebrow}</p>
                            <h2>{home.products.title}</h2>
                            <p className="tpl-eclat-lede">{home.products.lede}</p>
                        </div>
                    </Reveal>
                    <div className="tpl-eclat-product-grid">
                        {home.products.items.map((item, index) => (
                            <Reveal key={item.id} delay={index * 60}>
                                <article className="tpl-eclat-product">
                                    <div className="tpl-eclat-product-media">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            width={600}
                                            height={750}
                                        />
                                    </div>
                                    <h3>{item.name}</h3>
                                    <p>{item.detail}</p>
                                    <p className="tpl-eclat-product-price">{formatEur(item.price)}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-section-head">
                            <p className="tpl-eclat-eyebrow">Client notes</p>
                            <h2>Words from faces we know.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-eclat-review-grid">
                        {home.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 70}>
                                <article className="tpl-eclat-review">
                                    <blockquote>“{review.quote}”</blockquote>
                                    <footer>
                                        <strong>{review.name}</strong>
                                        {review.meta}
                                    </footer>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-eclat-section tpl-eclat-section-espresso">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <div className="tpl-eclat-cta-band">
                            <div>
                                <p className="tpl-eclat-eyebrow is-on-dark">{home.ritualCta.eyebrow}</p>
                                <h2>{home.ritualCta.title}</h2>
                                <p className="tpl-eclat-lede is-on-dark">{home.ritualCta.body}</p>
                                <div className="tpl-eclat-actions">
                                    <button
                                        type="button"
                                        className="tpl-eclat-btn tpl-eclat-btn-gold"
                                        onClick={() => onNavigate('/skin-ritual')}
                                    >
                                        {home.ritualCta.cta}
                                    </button>
                                    <button
                                        type="button"
                                        className="tpl-eclat-btn tpl-eclat-btn-ghost"
                                        onClick={() => onNavigate('/book')}
                                    >
                                        Book a consultation
                                    </button>
                                </div>
                            </div>
                            <CursorLight>
                                <div className="tpl-eclat-media is-wide">
                                    <img
                                        src={home.ritualCta.image}
                                        alt={home.ritualCta.alt}
                                        loading="lazy"
                                        width={1200}
                                        height={960}
                                    />
                                </div>
                            </CursorLight>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
