import { ArrowRight, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import Counters from '../components/Counters';
import ComfortScale from '../components/ComfortScale';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

const POINT_ICONS = [Stethoscope, ShieldCheck, Sparkles];

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-clara-page">
            <section className="tpl-clara-hero tpl-clara-hero-home">
                <div className="tpl-clara-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1203}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-clara-hero-shade" aria-hidden />
                <div className="tpl-clara-container tpl-clara-hero-copy">
                    <p className="tpl-clara-hero-brand">Clara</p>
                    <p className="tpl-clara-eyebrow is-on-dark">{home.eyebrow}</p>
                    <h1>{home.title}</h1>
                    <p className="tpl-clara-lede is-on-dark">{home.lede}</p>
                    <div className="tpl-clara-actions">
                        <a
                            href="#/smile-studio"
                            className="tpl-clara-btn tpl-clara-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/smile-studio');
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/treatments"
                            className="tpl-clara-btn tpl-clara-btn-ghost"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/treatments');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-ice">
                <div className="tpl-clara-container">
                    <Reveal>
                        <Counters />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-split">
                            <div className="tpl-clara-media tpl-clara-media-round">
                                <img
                                    src={home.promise.image}
                                    alt={home.promise.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1089}
                                />
                            </div>
                            <div>
                                <p className="tpl-clara-eyebrow">{home.promise.eyebrow}</p>
                                <h2>{home.promise.title}</h2>
                                <p className="tpl-clara-lede">{home.promise.body}</p>
                                <ul className="tpl-clara-point-list">
                                    {home.promise.points.map((point, index) => {
                                        const Icon = POINT_ICONS[index] || ShieldCheck;
                                        return (
                                            <li key={point.title}>
                                                <span className="tpl-clara-point-icon" aria-hidden>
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

            <section className="tpl-clara-section tpl-clara-section-ice">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">Featured care</p>
                            <h2>Start where patients usually start.</h2>
                            <p className="tpl-clara-lede">
                                Three clear entry points — each with from-price, duration, and our honest comfort scale.
                            </p>
                        </div>
                    </Reveal>
                    <div className="tpl-clara-card-grid">
                        {home.featured.map((item, index) => (
                            <Reveal key={item.id} delay={index * 80}>
                                <article className="tpl-clara-card">
                                    <div className="tpl-clara-card-media">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            width={1400}
                                            height={933}
                                        />
                                    </div>
                                    <div className="tpl-clara-card-body">
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                        <div className="tpl-clara-card-meta">
                                            <span>
                                                From <strong>{formatEur(item.priceFrom)}</strong>
                                            </span>
                                            <span>{item.duration}</span>
                                        </div>
                                        <ComfortScale level={item.comfort} />
                                        <button
                                            type="button"
                                            className="tpl-clara-text-link"
                                            onClick={() => onNavigate('/book', { service: item.id })}
                                        >
                                            Book {item.title}
                                            <ArrowRight size={16} strokeWidth={2} aria-hidden />
                                        </button>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-split is-reverse">
                            <div>
                                <p className="tpl-clara-eyebrow">{home.tech.eyebrow}</p>
                                <h2>{home.tech.title}</h2>
                                <p className="tpl-clara-lede">{home.tech.body}</p>
                                <ul className="tpl-clara-tech-list">
                                    {home.tech.items.map((item) => (
                                        <li key={item.title}>
                                            <strong>{item.title}</strong>
                                            <span>{item.body}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="tpl-clara-media tpl-clara-media-round">
                                <img
                                    src={home.tech.image}
                                    alt={home.tech.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1200}
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-navy">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head is-on-dark">
                            <p className="tpl-clara-eyebrow is-on-dark">Patient voices</p>
                            <h2>What trust sounds like.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-clara-review-grid">
                        {home.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 70}>
                                <blockquote className="tpl-clara-review">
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

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-insurance">
                            <div>
                                <p className="tpl-clara-eyebrow">{home.insurance.eyebrow}</p>
                                <h2>{home.insurance.title}</h2>
                                <p className="tpl-clara-lede">{home.insurance.body}</p>
                            </div>
                            <div className="tpl-clara-insurance-grid">
                                {home.insurance.points.map((point) => (
                                    <article key={point.title} className="tpl-clara-insurance-card">
                                        <h3>{point.title}</h3>
                                        <p>{point.body}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-mint">
                <div className="tpl-clara-container tpl-clara-cta-band">
                    <Reveal>
                        <p className="tpl-clara-eyebrow">Ready when you are</p>
                        <h2>Preview your smile — then book the slot.</h2>
                        <p className="tpl-clara-lede">
                            Open Smile Studio for before/after, shade previews, and a treatment finder that respects your nerves.
                        </p>
                        <div className="tpl-clara-actions">
                            <button
                                type="button"
                                className="tpl-clara-btn tpl-clara-btn-navy"
                                onClick={() => onNavigate('/smile-studio')}
                            >
                                Open Smile Studio
                            </button>
                            <button
                                type="button"
                                className="tpl-clara-btn tpl-clara-btn-secondary"
                                onClick={() => onNavigate('/book')}
                            >
                                Book a visit
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
