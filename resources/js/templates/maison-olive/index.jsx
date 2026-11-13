import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Playfair+Display:wght@400;500&display=swap';

export default function MaisonOliveTemplate() {
    const [menuTab, setMenuTab] = useState(content.menu.activeTab);

    return (
        <>
            <Head>
                <link head-key="tpl-mo-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link head-key="tpl-mo-gstatic" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link head-key="tpl-mo-font" rel="stylesheet" href={FONT_HREF} />
            </Head>
            <article className="tpl-mo">
                <section
                    className="tpl-mo-hero"
                    style={{ backgroundImage: `url(${content.hero.image})` }}
                >
                    <div className="tpl-mo-hero-shade" aria-hidden />
                    <header className="tpl-mo-nav">
                        <div className="tpl-mo-wordmark">
                            <span>{content.mark}</span>
                            <small>{content.tagline}</small>
                        </div>
                        <nav className="tpl-mo-links" aria-label="Page">
                            {content.nav.map((item) => (
                                <a key={item.label} href={item.href}>
                                    {item.label}
                                </a>
                            ))}
                        </nav>
                        <a className="tpl-mo-btn tpl-mo-btn-primary" href="#contact">
                            {content.book}
                        </a>
                    </header>

                    <div className="tpl-mo-hero-copy">
                        <p className="tpl-mo-eyebrow light">{content.hero.eyebrow}</p>
                        <h1>
                            {content.hero.title.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </h1>
                        <p className="tpl-mo-lede light">{content.hero.lede}</p>
                        <div className="tpl-mo-actions">
                            <a className="tpl-mo-btn tpl-mo-btn-primary" href="#contact">
                                {content.hero.primary}
                            </a>
                            <a className="tpl-mo-btn tpl-mo-btn-cream" href="#menu">
                                {content.hero.secondary}
                            </a>
                        </div>
                    </div>

                    <div className="tpl-mo-hero-meta">
                        <div className="tpl-mo-hours">
                            <span className="tpl-mo-dot" aria-hidden>
                                ●
                            </span>
                            <span>{content.hero.hours}</span>
                        </div>
                        <p>{content.hero.since}</p>
                    </div>
                </section>

                <section className="tpl-mo-section tpl-mo-story" id={content.story.id}>
                    <div className="tpl-mo-story-grid">
                        <div>
                            <p className="tpl-mo-eyebrow olive">{content.story.eyebrow}</p>
                            <h2>
                                {content.story.title.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </h2>
                            <p className="tpl-mo-lead">{content.story.lead}</p>
                            <p className="tpl-mo-body">{content.story.body}</p>
                            <div className="tpl-mo-stats">
                                {content.story.stats.map((stat) => (
                                    <div key={stat.label}>
                                        <strong>{stat.value}</strong>
                                        <span>{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <img
                            className="tpl-mo-photo"
                            src={content.story.image}
                            alt="A warm welcome inside Maison Olive"
                        />
                    </div>
                </section>

                <section className="tpl-mo-section tpl-mo-menu" id={content.menu.id}>
                    <p className="tpl-mo-eyebrow olive">{content.menu.eyebrow}</p>
                    <div className="tpl-mo-menu-intro">
                        <div>
                            <h2>
                                {content.menu.title.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </h2>
                            <p className="tpl-mo-body">{content.menu.lede}</p>
                        </div>
                        <p className="tpl-mo-season">
                            {content.menu.season.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                    </div>

                    <div className="tpl-mo-tabs" role="tablist" aria-label="Menu categories">
                        {content.menu.tabs.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                role="tab"
                                aria-selected={menuTab === tab}
                                className={menuTab === tab ? 'is-active' : undefined}
                                onClick={() => setMenuTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="tpl-mo-dishes">
                        {content.menu.dishes.map((dish) => (
                            <article
                                key={dish.name}
                                className={dish.featured ? 'tpl-mo-dish is-featured' : 'tpl-mo-dish'}
                            >
                                <img src={dish.image} alt={dish.name} />
                                <div>
                                    <p className="tpl-mo-dish-kicker">{dish.kicker}</p>
                                    <h3>{dish.name}</h3>
                                    <p>{dish.detail}</p>
                                    <p className="tpl-mo-dish-meta">{dish.meta}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="tpl-mo-dietary">
                        <p>{content.menu.dietary}</p>
                        <p>{content.menu.note}</p>
                    </div>
                </section>

                <section className="tpl-mo-section tpl-mo-gallery" id={content.gallery.id}>
                    <p className="tpl-mo-eyebrow olive">{content.gallery.eyebrow}</p>
                    <div className="tpl-mo-gallery-intro">
                        <h2>{content.gallery.title}</h2>
                        <p>
                            {content.gallery.aside.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                    </div>
                    <div className="tpl-mo-masonry">
                        {[0, 1, 2].map((column) => (
                            <div key={column} className="tpl-mo-masonry-col">
                                {content.gallery.photos
                                    .filter((_, index) => index % 3 === column)
                                    .map((photo) => (
                                        <img
                                            key={photo.alt}
                                            className={photo.tall ? 'is-tall' : 'is-short'}
                                            src={photo.src}
                                            alt={photo.alt}
                                        />
                                    ))}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="tpl-mo-section tpl-mo-reserve" id={content.reserve.id}>
                    <p className="tpl-mo-eyebrow olive">{content.reserve.eyebrow}</p>
                    <h2>{content.reserve.title}</h2>
                    <p className="tpl-mo-body">{content.reserve.lede}</p>

                    <div className="tpl-mo-reserve-grid">
                        <form className="tpl-mo-form" onSubmit={(event) => event.preventDefault()}>
                            <div className="tpl-mo-form-row three">
                                <label>
                                    <span>{content.reserve.fields.date.label}</span>
                                    <input defaultValue={content.reserve.fields.date.value} />
                                </label>
                                <label>
                                    <span>{content.reserve.fields.time.label}</span>
                                    <input defaultValue={content.reserve.fields.time.value} />
                                </label>
                                <label>
                                    <span>{content.reserve.fields.guests.label}</span>
                                    <input defaultValue={content.reserve.fields.guests.value} />
                                </label>
                            </div>
                            <div className="tpl-mo-form-row two">
                                <label>
                                    <span>{content.reserve.fields.name.label}</span>
                                    <input placeholder={content.reserve.fields.name.placeholder} />
                                </label>
                                <label>
                                    <span>{content.reserve.fields.phone.label}</span>
                                    <input placeholder={content.reserve.fields.phone.placeholder} />
                                </label>
                            </div>
                            <label>
                                <span>{content.reserve.fields.notes.label}</span>
                                <input placeholder={content.reserve.fields.notes.placeholder} />
                            </label>
                            <div className="tpl-mo-form-action">
                                <button type="submit" className="tpl-mo-btn tpl-mo-btn-primary">
                                    {content.reserve.cta}
                                </button>
                                <p>{content.reserve.parties}</p>
                            </div>
                            <p className="tpl-mo-policy">{content.reserve.policy}</p>
                        </form>

                        <aside className="tpl-mo-panel">
                            <h3>{content.reserve.panel.title}</h3>
                            <p className="tpl-mo-panel-label">{content.reserve.panel.findUs}</p>
                            <p>
                                {content.reserve.panel.address.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                            <p className="tpl-mo-panel-label">{content.reserve.panel.hoursLabel}</p>
                            <p className="tpl-mo-hours-list">
                                {content.reserve.panel.hours.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                            <p className="tpl-mo-panel-label">{content.reserve.panel.hello}</p>
                            <p>
                                <span>{content.reserve.panel.phone}</span>
                                <span>{content.reserve.panel.email}</span>
                            </p>
                        </aside>
                    </div>
                </section>

                <section className="tpl-mo-section tpl-mo-reviews" id={content.reviews.id}>
                    <p className="tpl-mo-eyebrow olive">{content.reviews.eyebrow}</p>
                    <div className="tpl-mo-reviews-intro">
                        <h2>{content.reviews.title}</h2>
                        <p className="tpl-mo-rating">
                            {content.reviews.rating.map((line) => (
                                <span key={line}>{line}</span>
                            ))}
                        </p>
                    </div>
                    <div className="tpl-mo-review-grid">
                        {content.reviews.items.map((item) => (
                            <blockquote key={item.name} className="tpl-mo-review">
                                <p className="tpl-mo-stars" aria-label="5 out of 5 stars">
                                    ★★★★★
                                </p>
                                <p>{item.quote}</p>
                                <footer>
                                    <strong>{item.name}</strong>
                                    <span>{item.meta}</span>
                                </footer>
                            </blockquote>
                        ))}
                    </div>
                </section>

                <footer className="tpl-mo-footer">
                    <div className="tpl-mo-footer-top">
                        <div className="tpl-mo-newsletter">
                            <h2>
                                {content.footer.title.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </h2>
                            <p>
                                {content.footer.lede.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </p>
                            <form
                                className="tpl-mo-signup"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <input
                                    type="email"
                                    placeholder={content.footer.emailPlaceholder}
                                    aria-label={content.footer.emailPlaceholder}
                                />
                                <button type="submit" className="tpl-mo-btn tpl-mo-btn-primary">
                                    {content.footer.signup}
                                </button>
                            </form>
                        </div>
                        <div className="tpl-mo-footer-cols">
                            <div>
                                <p className="tpl-mo-panel-label muted">{content.footer.findLabel}</p>
                                <p>
                                    {content.footer.find.map((line) => (
                                        <span key={line}>{line}</span>
                                    ))}
                                </p>
                                <p className="tpl-mo-footer-hours">
                                    {content.footer.hours.map((line) => (
                                        <span key={line}>{line}</span>
                                    ))}
                                </p>
                                <a href="#contact">{content.footer.directions}</a>
                            </div>
                            <div>
                                <p className="tpl-mo-panel-label muted">{content.footer.socialLabel}</p>
                                {content.footer.social.map((line) => (
                                    <p key={line}>{line}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="tpl-mo-giant">{content.footer.wordmark}</p>
                    <div className="tpl-mo-legal">
                        <p>{content.footer.legal}</p>
                        <p>{content.footer.policies}</p>
                    </div>
                </footer>
            </article>
        </>
    );
}
