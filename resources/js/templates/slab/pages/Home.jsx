import Reveal from '../components/Reveal';
import HotspotShowcase from '../components/HotspotShowcase';
import CropMarks from '../components/CropMarks';
import { content } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-home-hero">
                <div className="tpl-slab-home-hero-media">
                    <CropMarks />
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                    <div className="tpl-slab-home-hero-stamp tpl-slab-mono" aria-hidden>
                        SLAB / 00
                    </div>
                </div>
                <div className="tpl-slab-home-copy">
                    <p className="tpl-slab-eyebrow">{home.eyebrow}</p>
                    <h1>
                        Spaces built
                        <br />
                        on evidence.
                    </h1>
                    <p className="tpl-slab-lede">{home.lede}</p>
                    <div className="tpl-slab-actions">
                        <a
                            href="#showcase"
                            className="tpl-slab-btn tpl-slab-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('showcase')?.scrollIntoView({
                                    behavior: 'smooth',
                                });
                            }}
                        >
                            {home.primary}
                        </a>
                        <a
                            href="#/services"
                            className="tpl-slab-btn tpl-slab-btn-secondary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/services');
                            }}
                        >
                            {home.secondary}
                        </a>
                    </div>
                    <ul className="tpl-slab-home-meta tpl-slab-mono">
                        {home.heroMeta.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                    <div className="tpl-slab-home-aside">
                        <img
                            src={home.heroAside}
                            alt={home.heroAsideAlt}
                            width={600}
                            height={800}
                            loading="lazy"
                        />
                        <p className="tpl-slab-mono">Detail · concrete stair / RAL 9005 rail</p>
                    </div>
                </div>
            </section>

            <div id="showcase">
                <HotspotShowcase data={home.showcase} />
            </div>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">{home.processPreview.eyebrow}</p>
                            <h2>{home.processPreview.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-slab-process-grid">
                        {home.processPreview.steps.map((step, i) => (
                            <Reveal key={step.num} delay={i * 70}>
                                <article className="tpl-slab-process-card">
                                    <span className="tpl-slab-giant tpl-slab-mono">{step.num}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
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
                            <p className="tpl-slab-eyebrow">Recognition</p>
                            <h2>Awards & press.</h2>
                            <ul className="tpl-slab-award-list">
                                {home.awards.map((item) => (
                                    <li key={`${item.year}-${item.title}`}>
                                        <span className="tpl-slab-mono">{item.year}</span>
                                        <div>
                                            <strong>{item.title}</strong>
                                            <p className="tpl-slab-mono">{item.project}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <div>
                            <p className="tpl-slab-eyebrow">Selected press</p>
                            <ul className="tpl-slab-press-row">
                                {home.press.map((name) => (
                                    <li key={name} className="tpl-slab-mono">
                                        {name}
                                    </li>
                                ))}
                            </ul>
                            <blockquote className="tpl-slab-quote">
                                <p>“{home.testimonial.quote}”</p>
                                <footer>
                                    <strong>{home.testimonial.name}</strong>
                                    <span className="tpl-slab-mono">{home.testimonial.role}</span>
                                </footer>
                            </blockquote>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container tpl-slab-cta-band">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">Next</p>
                        <h2>Have a site and a budget band?</h2>
                        <p className="tpl-slab-lede">
                            Send a brief. We reply within two working days with capacity and a
                            suggested engagement.
                        </p>
                        <div className="tpl-slab-actions">
                            <a
                                href="#/brief"
                                className="tpl-slab-btn tpl-slab-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/brief');
                                }}
                            >
                                Start a brief
                            </a>
                            <a
                                href="#/projects"
                                className="tpl-slab-btn tpl-slab-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/projects');
                                }}
                            >
                                Browse projects
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
