import { ArrowUpRight } from 'lucide-react';
import { content, projectsByService } from '../content';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import BuildFrame from '../components/BuildFrame';
import FaqList from '../components/FaqList';
import CtaBand from '../components/CtaBand';

export default function Service({ onNavigate, service }) {
    if (!service) return null;
    const related = projectsByService(service.id).slice(0, 3);

    return (
        <div className="tpl-skela-page">
            <PageHero
                eyebrow={service.eyebrow}
                title={service.name}
                lede={service.summary}
                image={service.heroImage}
                alt={service.heroAlt}
                actions={
                    <a
                        href={`#${content.ctaPath}`}
                        className="tpl-skela-btn tpl-skela-btn-primary"
                        style={{ '--hero-cta': 0 }}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(content.ctaPath);
                        }}
                    >
                        Offerte voor {service.short.toLowerCase()}
                        <ArrowUpRight className="tpl-skela-btn-arrow" size={18} />
                    </a>
                }
            />

            <section className="tpl-skela-section">
                <div className="tpl-skela-container tpl-skela-split">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Wat we monteren</p>
                        <h2>Scope van de montage</h2>
                        <ul
                            style={{
                                margin: '24px 0 0',
                                padding: 0,
                                listStyle: 'none',
                                display: 'grid',
                                gap: 14,
                            }}
                        >
                            {service.install.map((item) => (
                                <li
                                    key={item}
                                    style={{
                                        padding: '14px 0',
                                        borderBottom: '1px solid var(--line)',
                                        fontSize: 17,
                                    }}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <BuildFrame
                        src={service.panelImage}
                        alt={service.panelAlt}
                        width={1100}
                        height={900}
                        delay={80}
                    />
                </div>
            </section>

            <section className="tpl-skela-section is-light">
                <div className="tpl-skela-container">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Voordelen</p>
                        <h2>Waarom deze montage telt</h2>
                    </Reveal>
                    <div className="tpl-skela-grid-3" style={{ marginTop: 40 }}>
                        {service.benefits.map((item, i) => (
                            <Reveal key={item.title} delay={i * 60}>
                                <article className="tpl-skela-card">
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-skela-section">
                <div className="tpl-skela-container tpl-skela-split">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Montage</p>
                        <h2>Hoe de montage werkt</h2>
                        <ol
                            style={{
                                margin: '28px 0 0',
                                padding: 0,
                                listStyle: 'none',
                                display: 'grid',
                                gap: 18,
                            }}
                        >
                            {service.process.map((item, index) => (
                                <li
                                    key={item}
                                    style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 16 }}
                                >
                                    <span
                                        className="tpl-skela-mono"
                                        style={{
                                            fontFamily: 'var(--font-display)',
                                            fontWeight: 750,
                                            color: 'var(--blue)',
                                            fontSize: 18,
                                        }}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span style={{ fontSize: 17 }}>{item}</span>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                    <Reveal delay={70}>
                        <div>
                            <p className="tpl-skela-eyebrow">Toepassingen</p>
                            <h3 style={{ marginBottom: 16 }}>Typische situaties</h3>
                            <div style={{ display: 'grid', gap: 10 }}>
                                {service.applications.map((item) => (
                                    <div
                                        key={item}
                                        className="tpl-skela-glass"
                                        style={{ padding: '16px 18px', fontSize: 16 }}
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-skela-section is-surface">
                <div className="tpl-skela-container">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">FAQ</p>
                        <h2>Veelgestelde vragen</h2>
                    </Reveal>
                    <div style={{ marginTop: 28 }}>
                        <FaqList items={service.faq} />
                    </div>
                </div>
            </section>

            {related.length ? (
                <section className="tpl-skela-section">
                    <div className="tpl-skela-container">
                        <Reveal>
                            <p className="tpl-skela-eyebrow">Gerelateerd</p>
                            <h2>Gerelateerde montagebeelden</h2>
                        </Reveal>
                        <div className="tpl-skela-grid-3" style={{ marginTop: 36 }}>
                            {related.map((project, i) => (
                                <Reveal key={project.slug} delay={i * 50}>
                                    <a
                                        href={`#/projecten/${project.slug}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate(`/projecten/${project.slug}`);
                                        }}
                                        style={{ display: 'grid', gap: 14 }}
                                    >
                                        <BuildFrame
                                            src={project.image}
                                            alt={project.alt}
                                            width={800}
                                            height={600}
                                            reveal={false}
                                            className="is-compact"
                                        />
                                        <div>
                                            <h3>{project.title}</h3>
                                            <p style={{ margin: '8px 0 0', fontSize: 15, color: 'var(--steel)' }}>
                                                {project.type}
                                            </p>
                                        </div>
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <CtaBand onNavigate={onNavigate} title={`Offerte voor ${service.name.toLowerCase()}`} />
        </div>
    );
}
