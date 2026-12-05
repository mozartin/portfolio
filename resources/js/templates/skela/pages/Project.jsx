import { content, getProject } from '../content';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import BuildFrame from '../components/BuildFrame';
import CtaBand from '../components/CtaBand';

export default function Project({ onNavigate, slug }) {
    const project = getProject(slug);
    if (!project) return null;

    const index = content.projects.findIndex((p) => p.slug === slug);
    const prev = content.projects[(index - 1 + content.projects.length) % content.projects.length];
    const next = content.projects[(index + 1) % content.projects.length];

    return (
        <div className="tpl-skela-page">
            <PageHero
                eyebrow={project.serviceLabel}
                title={project.title}
                lede={project.summary}
                image={project.image}
                alt={project.alt}
            />

            <section className="tpl-skela-section">
                <div className="tpl-skela-container tpl-skela-split">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Case</p>
                        <h2>Montageverhaal</h2>
                        <p className="tpl-skela-lede">{project.narrative}</p>
                        <p className="tpl-skela-note">{project.note}</p>
                    </Reveal>
                    <Reveal delay={70}>
                        <dl className="tpl-skela-facts">
                            <div>
                                <dt>Type werk</dt>
                                <dd>{project.facts.type}</dd>
                            </div>
                            <div>
                                <dt>Sector</dt>
                                <dd>{project.facts.sector}</dd>
                            </div>
                            <div>
                                <dt>Dienst</dt>
                                <dd>{project.serviceLabel}</dd>
                            </div>
                        </dl>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-skela-section is-surface">
                <div className="tpl-skela-container">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Beelden</p>
                        <h2>Galerie</h2>
                    </Reveal>
                    <div
                        style={{
                            marginTop: 36,
                            display: 'grid',
                            gap: 16,
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        }}
                    >
                        {project.gallery.map((item, i) => (
                            <BuildFrame
                                key={item.src}
                                src={item.src}
                                alt={item.alt}
                                width={900}
                                height={700}
                                delay={i * 50}
                                className="is-compact"
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-skela-section">
                <div className="tpl-skela-container">
                    <div className="tpl-skela-pager">
                        <a
                            href={`#/projecten/${prev.slug}`}
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/projecten/${prev.slug}`);
                            }}
                        >
                            <small>Vorige</small>
                            <strong>{prev.title}</strong>
                        </a>
                        <a
                            className="is-next"
                            href={`#/projecten/${next.slug}`}
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/projecten/${next.slug}`);
                            }}
                        >
                            <small>Volgende</small>
                            <strong>{next.title}</strong>
                        </a>
                    </div>
                </div>
            </section>

            <CtaBand onNavigate={onNavigate} />
        </div>
    );
}
