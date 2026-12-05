import Reveal from '../components/Reveal';
import ProjectIndex from '../components/ProjectIndex';
import { content } from '../content';

export default function Projects({ onNavigate }) {
    const { projects } = content;

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-page-hero tpl-slab-page-hero-plain">
                <div className="tpl-slab-container">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">{projects.eyebrow}</p>
                        <h1>{projects.title}</h1>
                        <p className="tpl-slab-lede">{projects.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-tight-top">
                <div className="tpl-slab-container">
                    <Reveal>
                        <ProjectIndex items={projects.items} onNavigate={onNavigate} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container tpl-slab-cta-band">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">Case studies</p>
                        <h2>Three projects in full detail.</h2>
                        <p className="tpl-slab-lede">
                            Canal House, Atelier Loft, and Harbour Flat include before/after
                            comparisons and material palettes built from site photography.
                        </p>
                        <div className="tpl-slab-case-links">
                            {projects.items
                                .filter((item) => !item.comingSoon)
                                .map((item) => (
                                    <a
                                        key={item.slug}
                                        href={`#/projects/${item.slug}`}
                                        className="tpl-slab-btn tpl-slab-btn-secondary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate(`/projects/${item.slug}`);
                                        }}
                                    >
                                        <span className="tpl-slab-mono">{item.number}</span>
                                        {item.title}
                                    </a>
                                ))}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
