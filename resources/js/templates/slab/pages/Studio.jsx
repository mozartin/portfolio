import Reveal from '../components/Reveal';
import CropMarks from '../components/CropMarks';
import { content } from '../content';

export default function Studio({ onNavigate }) {
    const { studio } = content;

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-page-hero">
                <div className="tpl-slab-container">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">{studio.eyebrow}</p>
                        <h1>{studio.title}</h1>
                        <p className="tpl-slab-lede">{studio.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-slab-page-hero-frame">
                    <div className="tpl-slab-page-hero-media">
                        <CropMarks />
                        <img
                            src={studio.heroImage}
                            alt={studio.heroAlt}
                            width={1800}
                            height={1000}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container">
                    <div className="tpl-slab-principles">
                        {studio.principles.map((item, i) => (
                            <Reveal key={item.num} delay={i * 70}>
                                <article>
                                    <span className="tpl-slab-giant tpl-slab-mono">{item.num}</span>
                                    <h2>{item.title}</h2>
                                    <p>{item.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">Team</p>
                            <h2>Principals & associates.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-slab-team-grid">
                        {studio.team.map((person, i) => (
                            <Reveal key={person.name} delay={i * 80}>
                                <article className="tpl-slab-team-card">
                                    <img
                                        src={person.image}
                                        alt={person.alt}
                                        width={800}
                                        height={1000}
                                        loading="lazy"
                                    />
                                    <h3>{person.name}</h3>
                                    <p className="tpl-slab-mono">{person.role}</p>
                                    <p>{person.bio}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={120}>
                        <figure className="tpl-slab-team-figure">
                            <img
                                src={studio.teamImage}
                                alt={studio.teamAlt}
                                width={1400}
                                height={1000}
                                loading="lazy"
                            />
                            <figcaption className="tpl-slab-mono">
                                Entrepotdok studio · drawing review
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">Process</p>
                            <h2>How a project moves.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-slab-timeline">
                        {studio.process.map((step, i) => (
                            <Reveal key={step.num} delay={i * 60}>
                                <article className="tpl-slab-timeline-item">
                                    <div className="tpl-slab-timeline-copy">
                                        <span className="tpl-slab-mono">
                                            {step.num} · {step.weeks}
                                        </span>
                                        <h3>{step.title}</h3>
                                        <p>{step.text}</p>
                                    </div>
                                    <img
                                        src={step.image}
                                        alt={step.alt}
                                        width={900}
                                        height={700}
                                        loading="lazy"
                                    />
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container tpl-slab-split">
                    <Reveal>
                        <div>
                            <p className="tpl-slab-eyebrow">Awards</p>
                            <h2>Recognition.</h2>
                            <ul className="tpl-slab-award-list">
                                {studio.awards.map((item) => (
                                    <li key={`${item.year}-${item.title}`}>
                                        <span className="tpl-slab-mono">{item.year}</span>
                                        <div>
                                            <strong>
                                                {item.org} — {item.title}
                                            </strong>
                                            <p className="tpl-slab-mono">{item.project}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <div>
                            <p className="tpl-slab-eyebrow">Press</p>
                            <h2>In print & online.</h2>
                            <ul className="tpl-slab-press-list">
                                {studio.press.map((item) => (
                                    <li key={item.title}>
                                        <span className="tpl-slab-mono">
                                            {item.year} · {item.outlet}
                                        </span>
                                        <strong>{item.title}</strong>
                                    </li>
                                ))}
                            </ul>
                            <div className="tpl-slab-actions" style={{ marginTop: 'var(--space-6)' }}>
                                <a
                                    href="#/brief"
                                    className="tpl-slab-btn tpl-slab-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/brief');
                                    }}
                                >
                                    Work with us
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
