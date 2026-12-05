import { ArrowRight, Scale, ScrollText, Shield } from 'lucide-react';
import CaseFolders from '../components/CaseFolders';
import Counters from '../components/Counters';
import RedactedText from '../components/RedactedText';
import Reveal from '../components/Reveal';
import { content } from '../content';

const POINT_ICONS = [Scale, ScrollText, Shield];

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-meridian-page">
            <section className="tpl-meridian-hero">
                <div className="tpl-meridian-hero-media">
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1202}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-meridian-hero-shade" aria-hidden />
                <div className="tpl-meridian-container tpl-meridian-hero-copy">
                    <p className="tpl-meridian-hero-brand">Meridian</p>
                    <p className="tpl-meridian-eyebrow is-on-dark">{home.eyebrow}</p>
                    <h1>{home.title}</h1>
                    <p className="tpl-meridian-lede is-on-dark">{home.lede}</p>
                    <div className="tpl-meridian-actions">
                        <a
                            href="#/consult?triage=1"
                            className="tpl-meridian-btn tpl-meridian-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/consult', { triage: true });
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/practice"
                            className="tpl-meridian-btn tpl-meridian-btn-ghost"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/practice');
                            }}
                        >
                            {home.secondary}
                            <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
                        </a>
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-navy">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <Counters />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <p className="tpl-meridian-eyebrow">{home.redacted.eyebrow}</p>
                        <hr className="tpl-meridian-rule" />
                        <RedactedText lines={home.redacted.lines} />
                        <p
                            className="tpl-meridian-body"
                            style={{ marginTop: 24, fontSize: 'var(--text-sm)' }}
                        >
                            Hover a line — or scroll — to lift the redaction.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-split">
                            <div className="tpl-meridian-media">
                                <img
                                    src={home.promise.image}
                                    alt={home.promise.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1067}
                                />
                            </div>
                            <div>
                                <p className="tpl-meridian-eyebrow">{home.promise.eyebrow}</p>
                                <h2>{home.promise.title}</h2>
                                <p className="tpl-meridian-lede">{home.promise.body}</p>
                                <ul className="tpl-meridian-point-list">
                                    {home.promise.points.map((point, index) => {
                                        const Icon = POINT_ICONS[index] || Scale;
                                        return (
                                            <li key={point.title}>
                                                <span className="tpl-meridian-point-icon" aria-hidden>
                                                    <Icon size={18} strokeWidth={1.75} />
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

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">{content.practice.eyebrow}</p>
                            <h2>Practice files, ready to open.</h2>
                            <p className="tpl-meridian-lede">
                                Tab through the folders — process, timeline, and fee posture for each
                                desk.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <CaseFolders />
                    </Reveal>
                    <div className="tpl-meridian-actions">
                        <a
                            href="#/practice"
                            className="tpl-meridian-btn tpl-meridian-btn-outline"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/practice');
                            }}
                        >
                            Full practice & results
                        </a>
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">{home.insights.eyebrow}</p>
                            <h2>{home.insights.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-insight-grid">
                        {home.insights.items.map((item, index) => (
                            <Reveal key={item.id} delay={index * 70}>
                                <article className="tpl-meridian-insight">
                                    <div className="tpl-meridian-insight-media">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            width={800}
                                            height={500}
                                        />
                                    </div>
                                    <div className="tpl-meridian-insight-body">
                                        <span className="tpl-meridian-insight-tag">{item.tag}</span>
                                        <h3>{item.title}</h3>
                                        <p>{item.excerpt}</p>
                                        <time dateTime={item.date}>{item.date}</time>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-cta-band">
                            <div>
                                <hr className="tpl-meridian-rule" />
                                <h2>{home.ctaBand.title}</h2>
                                <p>{home.ctaBand.body}</p>
                            </div>
                            <div className="tpl-meridian-actions" style={{ marginTop: 0 }}>
                                <a
                                    href="#/consult?triage=1"
                                    className="tpl-meridian-btn tpl-meridian-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/consult', { triage: true });
                                    }}
                                >
                                    {home.ctaBand.primary}
                                </a>
                                <a
                                    href="#/consult"
                                    className="tpl-meridian-btn tpl-meridian-btn-ghost"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/consult');
                                    }}
                                >
                                    {home.ctaBand.secondary}
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
