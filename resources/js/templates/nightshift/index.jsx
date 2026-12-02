import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import {
    ArrowDown,
    ArrowLeftRight,
    ArrowUpRight,
    CalendarClock,
    ChevronDown,
    ExternalLink,
    Send,
    Wrench,
} from 'lucide-react';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap';

function formatMoney(value) {
    return `£${Math.round(value).toLocaleString('en-GB')}`;
}

export default function NightshiftTemplate() {
    const [activeService, setActiveService] = useState(content.services.items[0].id);
    const [compareCar, setCompareCar] = useState(content.difference.cars[0]);
    const [split, setSplit] = useState(50);
    const [dragging, setDragging] = useState(false);
    const compareRef = useRef(null);

    const [sizeId, setSizeId] = useState(content.quote.defaults.size);
    const [packageId, setPackageId] = useState(content.quote.defaults.package);
    const [extras, setExtras] = useState(() => new Set(content.quote.defaults.extras));

    const size = content.quote.sizes.find((item) => item.id === sizeId);
    const pack = content.quote.packages.find((item) => item.id === packageId);
    const extrasTotal = content.quote.extras
        .filter((item) => extras.has(item.id))
        .reduce((sum, item) => sum + item.price, 0);
    const total = (pack?.price ?? 0) * (size?.multiplier ?? 1) + extrasTotal;

    useEffect(() => {
        if (!dragging) return undefined;

        const onMove = (event) => {
            const frame = compareRef.current;
            if (!frame) return;
            const point = event.touches?.[0] ?? event;
            const rect = frame.getBoundingClientRect();
            const next = ((point.clientX - rect.left) / rect.width) * 100;
            setSplit(Math.min(92, Math.max(8, next)));
        };
        const onUp = () => setDragging(false);

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('touchmove', onMove, { passive: true });
        window.addEventListener('touchend', onUp);
        return () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('touchmove', onMove);
            window.removeEventListener('touchend', onUp);
        };
    }, [dragging]);

    const toggleExtra = (id) => {
        setExtras((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <>
            <Head>
                <link head-key="tpl-ns-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link head-key="tpl-ns-gstatic" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link head-key="tpl-ns-font" rel="stylesheet" href={FONT_HREF} />
            </Head>
            <article className="tpl-ns">
                <section className="tpl-ns-hero">
                    <div
                        className="tpl-ns-hero-media"
                        style={{ backgroundImage: `url(${content.hero.image})` }}
                        aria-hidden
                    />
                    <div className="tpl-ns-hero-shade" aria-hidden />

                    <header className="tpl-ns-nav">
                        <div className="tpl-ns-wordmark">
                            <span>{content.mark}</span>
                            <small>{content.tagline}</small>
                        </div>
                        <nav className="tpl-ns-links" aria-label="Page">
                            {content.nav.map((item) => (
                                <a key={item.label} href={item.href}>
                                    {item.label}
                                </a>
                            ))}
                        </nav>
                        <a className="tpl-ns-btn tpl-ns-btn-signal" href="#booking">
                            <CalendarClock size={16} strokeWidth={2} aria-hidden />
                            <span>{content.book}</span>
                        </a>
                    </header>

                    <div className="tpl-ns-hero-copy">
                        <p className="tpl-ns-mono signal">{content.hero.eyebrow}</p>
                        <h1>
                            {content.hero.title.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </h1>
                        <p className="tpl-ns-mono signal">{content.hero.kicker}</p>
                        <p className="tpl-ns-lede">
                            {content.hero.lede.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                        <div className="tpl-ns-actions">
                            <a className="tpl-ns-btn tpl-ns-btn-signal" href="#quote">
                                <Wrench size={16} strokeWidth={2} aria-hidden />
                                <span>{content.hero.primary}</span>
                            </a>
                            <a className="tpl-ns-btn tpl-ns-btn-ghost" href="#services">
                                <span>{content.hero.secondary}</span>
                                <ArrowDown size={16} strokeWidth={2} aria-hidden />
                            </a>
                        </div>
                    </div>

                    <div className="tpl-ns-hero-meta">
                        <p className="tpl-ns-mono muted">{content.hero.location}</p>
                        <div className="tpl-ns-gauge" aria-hidden>
                            <p className="tpl-ns-mono muted">{content.hero.strip}</p>
                            <div className="tpl-ns-ticks">
                                {Array.from({ length: 29 }, (_, index) => (
                                    <span
                                        key={index}
                                        className={index % 5 === 0 ? 'is-major' : undefined}
                                        style={{
                                            opacity: index < 10 ? 1 : 0.35,
                                            background: index < 10 ? 'var(--signal)' : 'var(--line)',
                                        }}
                                    />
                                ))}
                            </div>
                            <p className="tpl-ns-mono muted tpl-ns-scroll-hint">
                                <span>{content.hero.scroll}</span>
                                <ChevronDown size={14} strokeWidth={2} />
                            </p>
                        </div>
                    </div>
                </section>

                <section className="tpl-ns-section tpl-ns-services" id={content.services.id}>
                    <div className="tpl-ns-services-copy">
                        <p className="tpl-ns-mono signal">{content.services.eyebrow}</p>
                        <h2>
                            {content.services.title.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </h2>
                        <p className="tpl-ns-body">
                            {content.services.lede.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                        <img
                            className="tpl-ns-services-photo"
                            src={content.services.image}
                            alt="Ceramic coating application"
                        />
                        <p className="tpl-ns-mono muted">{content.services.pick}</p>
                    </div>
                    <ul className="tpl-ns-service-list">
                        {content.services.items.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    className={
                                        activeService === item.id
                                            ? 'tpl-ns-service is-active'
                                            : 'tpl-ns-service'
                                    }
                                    onClick={() => setActiveService(item.id)}
                                    onMouseEnter={() => setActiveService(item.id)}
                                >
                                    <span className="tpl-ns-mono">{item.num}</span>
                                    <span className="tpl-ns-service-main">
                                        <strong>{item.name}</strong>
                                        <em>{item.detail}</em>
                                    </span>
                                    <span className="tpl-ns-mono price">{item.price}</span>
                                    <span className="tpl-ns-arrow" aria-hidden>
                                        <ArrowUpRight size={22} strokeWidth={1.75} />
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="tpl-ns-section tpl-ns-difference" id={content.difference.id}>
                    <p className="tpl-ns-mono signal">{content.difference.eyebrow}</p>
                    <h2>{content.difference.title}</h2>
                    <p className="tpl-ns-mono muted">{content.difference.caption}</p>
                    <div className="tpl-ns-chips" role="tablist" aria-label="Comparison cars">
                        {content.difference.cars.map((car) => (
                            <button
                                key={car}
                                type="button"
                                role="tab"
                                aria-selected={compareCar === car}
                                className={compareCar === car ? 'is-active' : undefined}
                                onClick={() => setCompareCar(car)}
                            >
                                {car}
                            </button>
                        ))}
                    </div>
                    <div
                        ref={compareRef}
                        className="tpl-ns-compare"
                        onPointerDown={() => setDragging(true)}
                    >
                        <img
                            className="tpl-ns-compare-base"
                            src={content.difference.image}
                            alt={`${compareCar} before paint correction`}
                        />
                        <div className="tpl-ns-compare-after" style={{ width: `${split}%` }}>
                            <img
                                src={content.difference.image}
                                alt={`${compareCar} after paint correction`}
                            />
                        </div>
                        <span className="tpl-ns-badge before">BEFORE</span>
                        <span className="tpl-ns-badge after">AFTER</span>
                        <div className="tpl-ns-compare-line" style={{ left: `${split}%` }}>
                            <button
                                type="button"
                                className="tpl-ns-compare-handle"
                                aria-label="Drag to compare before and after"
                                onPointerDown={(event) => {
                                    event.preventDefault();
                                    setDragging(true);
                                }}
                            >
                                <ArrowLeftRight size={18} strokeWidth={2.25} />
                            </button>
                        </div>
                    </div>
                    <div className="tpl-ns-compare-meta">
                        <p className="tpl-ns-mono muted">{content.difference.hint}</p>
                        <p className="tpl-ns-mono muted">{content.difference.note}</p>
                    </div>
                </section>

                <section className="tpl-ns-section tpl-ns-quote" id={content.quote.id}>
                    <div className="tpl-ns-quote-intro">
                        <p className="tpl-ns-mono signal">{content.quote.eyebrow}</p>
                        <h2>
                            {content.quote.title.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </h2>
                        <p className="tpl-ns-body">
                            {content.quote.lede.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                    </div>

                    <div className="tpl-ns-quote-builder">
                        <p className="tpl-ns-mono">{content.quote.sizesLabel}</p>
                        <div className="tpl-ns-chips">
                            {content.quote.sizes.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={sizeId === item.id ? 'is-active' : undefined}
                                    onClick={() => setSizeId(item.id)}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        <p className="tpl-ns-mono">{content.quote.packagesLabel}</p>
                        <div className="tpl-ns-packages">
                            {content.quote.packages.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={
                                        packageId === item.id
                                            ? 'tpl-ns-package is-active'
                                            : 'tpl-ns-package'
                                    }
                                    onClick={() => setPackageId(item.id)}
                                >
                                    <span className="tpl-ns-mono check">
                                        {packageId === item.id ? '[×]' : '[ ]'}
                                    </span>
                                    <span>
                                        <strong>{item.name}</strong>
                                        <em>{item.detail}</em>
                                    </span>
                                    <span className="tpl-ns-mono">{formatMoney(item.price)}</span>
                                </button>
                            ))}
                        </div>

                        <p className="tpl-ns-mono">{content.quote.extrasLabel}</p>
                        <div className="tpl-ns-extras">
                            {content.quote.extras.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={extras.has(item.id) ? 'is-active' : undefined}
                                    onClick={() => toggleExtra(item.id)}
                                >
                                    {extras.has(item.id) ? '[×]' : '[ ]'} {item.label} +
                                    {formatMoney(item.price)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <aside className="tpl-ns-summary">
                        <p className="tpl-ns-mono">{content.quote.summaryLabel}</p>
                        <p className="tpl-ns-total">{formatMoney(total)}</p>
                        <p className="tpl-ns-mono">
                            {size?.label} / {pack?.name}
                        </p>
                        {content.quote.extras
                            .filter((item) => extras.has(item.id))
                            .map((item) => (
                                <p key={item.id} className="tpl-ns-mono">
                                    + {item.label} DETAIL
                                </p>
                            ))}
                        <hr />
                        <p className="tpl-ns-summary-lede">
                            {content.quote.summaryLede.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                        <a className="tpl-ns-btn tpl-ns-btn-ink" href="#booking">
                            <span>{content.quote.cta}</span>
                            <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
                        </a>
                        <p className="tpl-ns-summary-note">
                            {content.quote.summaryNote.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                    </aside>
                </section>

                <section className="tpl-ns-section tpl-ns-process">
                    <p className="tpl-ns-mono signal">{content.process.eyebrow}</p>
                    <h2>{content.process.title}</h2>
                    <ol className="tpl-ns-steps">
                        {content.process.steps.map((step) => (
                            <li key={step.num} className={step.active ? 'is-active' : undefined}>
                                <span className="tpl-ns-step-marker">
                                    <span className="tpl-ns-mono">{step.num}</span>
                                </span>
                                <strong>{step.name}</strong>
                                <em>{step.detail}</em>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="tpl-ns-stats" aria-label="Studio stats">
                    {content.stats.map((stat) => (
                        <div key={stat.label}>
                            <strong>{stat.value}</strong>
                            <span className="tpl-ns-mono">{stat.label}</span>
                        </div>
                    ))}
                </section>

                <section className="tpl-ns-section tpl-ns-work" id={content.work.id}>
                    <div className="tpl-ns-work-intro">
                        <div>
                            <p className="tpl-ns-mono signal">{content.work.eyebrow}</p>
                            <h2>{content.work.title}</h2>
                        </div>
                        <p className="tpl-ns-mono muted">{content.work.aside}</p>
                    </div>
                    <div className="tpl-ns-work-grid">
                        <figure className="is-wide">
                            <img src={content.work.photos[0].src} alt={content.work.photos[0].label} />
                            <figcaption className="tpl-ns-mono muted">
                                {content.work.photos[0].label}
                            </figcaption>
                        </figure>
                        <div className="tpl-ns-work-mid">
                            <figure>
                                <img
                                    src={content.work.photos[1].src}
                                    alt={content.work.photos[1].label}
                                />
                                <figcaption className="tpl-ns-mono muted">
                                    {content.work.photos[1].label}
                                </figcaption>
                            </figure>
                            <p className="tpl-ns-stamp">
                                {content.work.stamp.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                        </div>
                        <figure className="is-tall">
                            <img src={content.work.photos[2].src} alt={content.work.photos[2].label} />
                            <figcaption className="tpl-ns-mono muted">
                                {content.work.photos[2].label}
                            </figcaption>
                        </figure>
                    </div>
                </section>

                <section className="tpl-ns-section tpl-ns-reviews">
                    <div className="tpl-ns-reviews-intro">
                        <div>
                            <p className="tpl-ns-mono signal">{content.reviews.eyebrow}</p>
                            <h2>{content.reviews.title}</h2>
                        </div>
                        <p className="tpl-ns-mono signal">{content.reviews.rating}</p>
                    </div>
                    <div className="tpl-ns-review-grid">
                        {content.reviews.items.map((item) => (
                            <blockquote key={item.meta} className="tpl-ns-review">
                                <p className="tpl-ns-mono signal">★★★★★  /  VERIFIED OWNER</p>
                                <p className="tpl-ns-review-quote">{item.quote}</p>
                                <p>{item.body}</p>
                                <footer className="tpl-ns-mono">{item.meta}</footer>
                            </blockquote>
                        ))}
                    </div>
                </section>

                <section className="tpl-ns-section tpl-ns-booking" id={content.booking.id}>
                    <div className="tpl-ns-hazard" aria-hidden />
                    <div className="tpl-ns-booking-copy">
                        <p className="tpl-ns-mono">{content.booking.eyebrow}</p>
                        <h2>
                            {content.booking.title.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </h2>
                        <p>{content.booking.lede}</p>
                        <p className="tpl-ns-mono">{content.booking.stamp}</p>
                    </div>
                    <form
                        className="tpl-ns-booking-form"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <label>
                            <span>{content.booking.fields.name.label}</span>
                            <input
                                defaultValue={content.booking.fields.name.placeholder}
                                aria-label={content.booking.fields.name.label}
                            />
                        </label>
                        <label>
                            <span>{content.booking.fields.contact.label}</span>
                            <input
                                placeholder={content.booking.fields.contact.placeholder}
                                aria-label={content.booking.fields.contact.label}
                            />
                        </label>
                        <label>
                            <span>{content.booking.fields.car.label}</span>
                            <input
                                placeholder={content.booking.fields.car.placeholder}
                                aria-label={content.booking.fields.car.label}
                            />
                        </label>
                        <button type="submit" className="tpl-ns-btn tpl-ns-btn-ink">
                            <span>{content.booking.cta}</span>
                            <Send size={16} strokeWidth={2} aria-hidden />
                        </button>
                        <p>{content.booking.note}</p>
                    </form>
                </section>

                <footer className="tpl-ns-footer">
                    <div className="tpl-ns-footer-brand">
                        <p className="tpl-ns-footer-mark">{content.footer.mark}</p>
                        <p className="tpl-ns-mono muted">{content.footer.tagline}</p>
                        <p className="tpl-ns-footer-lede">{content.footer.lede}</p>
                        <div className="tpl-ns-map" aria-hidden>
                            <span className="tpl-ns-map-pin" />
                            <span className="tpl-ns-mono signal">{content.footer.mapLabel}</span>
                            <span className="tpl-ns-mono">{content.footer.mapPin}</span>
                        </div>
                    </div>
                    <div className="tpl-ns-footer-cols">
                        <div>
                            <p className="tpl-ns-mono signal">{content.footer.visitLabel}</p>
                            <p>
                                {content.footer.visit.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                        </div>
                        <div>
                            <p className="tpl-ns-mono signal">{content.footer.hoursLabel}</p>
                            <p>
                                {content.footer.hours.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                        </div>
                        <div>
                            <p className="tpl-ns-mono signal">{content.footer.socialLabel}</p>
                            <p className="tpl-ns-footer-social">
                                {content.footer.social.map((item) => (
                                    <a key={item.label} href={item.href}>
                                        <span>{item.label}</span>
                                        {item.href.startsWith('mailto:') ? null : (
                                            <ExternalLink size={12} strokeWidth={2} aria-hidden />
                                        )}
                                    </a>
                                ))}
                            </p>
                        </div>
                        <p className="tpl-ns-slogan">{content.footer.slogan}</p>
                    </div>
                    <div className="tpl-ns-legal">
                        <p className="tpl-ns-mono muted">{content.footer.legal}</p>
                        <p className="tpl-ns-mono muted">{content.footer.policies}</p>
                    </div>
                </footer>
            </article>
        </>
    );
}
