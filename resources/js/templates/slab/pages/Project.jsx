import Reveal from '../components/Reveal';
import CropMarks from '../components/CropMarks';
import BeforeAfter from '../components/BeforeAfter';
import MaterialPalette from '../components/MaterialPalette';
import { content } from '../content';

export default function Project({ onNavigate, slug }) {
    const study = content.caseStudies[slug];

    if (!study) {
        return (
            <div className="tpl-slab-page">
                <section className="tpl-slab-section">
                    <div className="tpl-slab-container">
                        <h1>Project not found</h1>
                        <button
                            type="button"
                            className="tpl-slab-btn tpl-slab-btn-primary"
                            onClick={() => onNavigate('/projects')}
                        >
                            Back to index
                        </button>
                    </div>
                </section>
            </div>
        );
    }

    const siblings = content.projects.items.filter((item) => !item.comingSoon);
    const currentIndex = siblings.findIndex((item) => item.slug === slug);
    const next = siblings[(currentIndex + 1) % siblings.length];

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-project-hero">
                <div className="tpl-slab-container">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">
                            Project {study.number} · {study.year}
                        </p>
                        <h1>{study.title}</h1>
                        <p className="tpl-slab-lede">{study.lede}</p>
                        <dl className="tpl-slab-project-meta">
                            <div>
                                <dt className="tpl-slab-mono">Location</dt>
                                <dd>{study.location}</dd>
                            </div>
                            <div>
                                <dt className="tpl-slab-mono">Type</dt>
                                <dd>{study.type}</dd>
                            </div>
                            <div>
                                <dt className="tpl-slab-mono">Area</dt>
                                <dd>{study.area}</dd>
                            </div>
                            <div>
                                <dt className="tpl-slab-mono">Budget</dt>
                                <dd>{study.budget}</dd>
                            </div>
                        </dl>
                    </Reveal>
                </div>
                <div className="tpl-slab-page-hero-frame">
                    <div className="tpl-slab-project-hero-media">
                        <CropMarks />
                        <img
                            src={study.hero}
                            alt={study.heroAlt}
                            width={1600}
                            height={1100}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container tpl-slab-split">
                    <Reveal>
                        <div>
                            <p className="tpl-slab-eyebrow">Brief</p>
                            <h2>What was asked.</h2>
                            <p>{study.brief}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <div>
                            <p className="tpl-slab-eyebrow">Approach</p>
                            <h2>How we answered.</h2>
                            <p>{study.approach}</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">Before / after</p>
                            <h2>Evidence of the change.</h2>
                        </div>
                    </Reveal>
                    <Reveal delay={60}>
                        <BeforeAfter
                            before={study.before}
                            beforeAlt={study.beforeAlt}
                            after={study.after}
                            afterAlt={study.afterAlt}
                            caption={study.compareCaption}
                        />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">Material palette</p>
                            <h2>Samples from the build.</h2>
                            <p className="tpl-slab-lede">
                                Real material photographs — not flat colour chips.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={60}>
                        <MaterialPalette materials={study.materials} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container">
                    <Reveal>
                        <ul className="tpl-slab-stat-row">
                            {study.stats.map((stat) => (
                                <li key={stat.label}>
                                    <span className="tpl-slab-mono">{stat.label}</span>
                                    <strong>{stat.value}</strong>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <div className="tpl-slab-gallery">
                        {study.gallery.map((shot, i) => (
                            <Reveal key={shot.caption} delay={i * 50}>
                                <figure>
                                    <img
                                        src={shot.image}
                                        alt={shot.alt}
                                        width={1200}
                                        height={900}
                                        loading="lazy"
                                    />
                                    <figcaption className="tpl-slab-mono">{shot.caption}</figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container tpl-slab-project-nav">
                    <button
                        type="button"
                        className="tpl-slab-btn tpl-slab-btn-secondary"
                        onClick={() => onNavigate('/projects')}
                    >
                        All projects
                    </button>
                    {next ? (
                        <button
                            type="button"
                            className="tpl-slab-btn tpl-slab-btn-primary"
                            onClick={() => onNavigate(`/projects/${next.slug}`)}
                        >
                            Next · {next.title}
                        </button>
                    ) : null}
                </div>
            </section>
        </div>
    );
}
