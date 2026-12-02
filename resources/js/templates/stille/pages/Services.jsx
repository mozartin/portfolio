import { useState } from 'react';
import Reveal from '../components/Reveal';
import { content, formatEuro } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;
    const [modality, setModality] = useState('offline');
    const panel = modality === 'offline' ? services.modality.offline : services.modality.online;

    return (
        <div className="tpl-stille-page">
            <section className="tpl-stille-page-hero">
                <div className="tpl-stille-container tpl-stille-page-hero-grid">
                    <div>
                        <p className="tpl-stille-eyebrow">{services.eyebrow}</p>
                        <h1>{services.title}</h1>
                        <p className="tpl-stille-lede">{services.lede}</p>
                        <div className="tpl-stille-actions">
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.cta}
                            </a>
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.introCta}
                            </a>
                        </div>
                    </div>
                    <div className="tpl-stille-media tpl-stille-media-wide">
                        <img
                            src={services.heroImage}
                            alt={services.heroAlt}
                            width={1400}
                            height={875}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <div className="tpl-stille-grid-3">
                        {services.formats.map((format, index) => (
                            <Reveal key={format.id} delay={index * 70}>
                                <article
                                    className={`tpl-stille-price-card${format.id === 'individual' ? ' is-featured' : ''}`}
                                >
                                    <p className="tpl-stille-eyebrow" style={{ marginBottom: 0 }}>
                                        {format.duration}
                                    </p>
                                    <h2 style={{ fontSize: 'var(--text-xl)', margin: 0 }}>{format.name}</h2>
                                    <p className="tpl-stille-price">
                                        {formatEuro(format.price)}
                                        {format.price > 0 ? <small>/ session</small> : null}
                                    </p>
                                    <p className="tpl-stille-body" style={{ fontSize: 'var(--text-sm)' }}>
                                        {format.detail}
                                    </p>
                                    <ul className="tpl-stille-price-list">
                                        {format.includes.map((line) => (
                                            <li key={line}>{line}</li>
                                        ))}
                                    </ul>
                                    <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                                        <a
                                            href="#/book"
                                            className="tpl-stille-btn tpl-stille-btn-secondary"
                                            style={{ width: '100%' }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate('/book');
                                            }}
                                        >
                                            {format.price === 0 ? 'Reserve intro' : 'Book this'}
                                        </a>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <p className="tpl-stille-body" style={{ marginTop: 28, fontSize: 'var(--text-sm)' }}>
                        {services.note}
                    </p>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <p className="tpl-stille-eyebrow">Where we meet</p>
                        <h2>{services.modality.title}</h2>
                        <p className="tpl-stille-lede">{services.modality.body}</p>
                        <div style={{ marginTop: 24 }}>
                            <div className="tpl-stille-toggle" role="group" aria-label="Session format">
                                <button
                                    type="button"
                                    className={modality === 'offline' ? 'is-active' : undefined}
                                    onClick={() => setModality('offline')}
                                >
                                    {services.modality.offline.label}
                                </button>
                                <button
                                    type="button"
                                    className={modality === 'online' ? 'is-active' : undefined}
                                    onClick={() => setModality('online')}
                                >
                                    {services.modality.online.label}
                                </button>
                            </div>
                        </div>
                        <div className="tpl-stille-modality-panel">
                            <h3>{panel.label}</h3>
                            <ul>
                                {panel.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <div className="tpl-stille-banner">
                            <div>
                                <h2>Begin with a conversation.</h2>
                                <p>
                                    Prefer to sense the fit first? The free 15-minute intro call is
                                    open — no intake form pressure.
                                </p>
                            </div>
                            <a
                                href="#/book"
                                className="tpl-stille-btn tpl-stille-btn-clay"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {content.introCta}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
