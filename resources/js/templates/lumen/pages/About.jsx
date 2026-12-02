import Reveal from '../components/Reveal';
import DarkroomImage from '../components/DarkroomImage';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-lumen-page">
            <section className="tpl-lumen-page-hero">
                <div className="tpl-lumen-page-hero-copy">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-lumen-lede">{about.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-lumen-page-hero-media">
                    <DarkroomImage
                        src={about.heroImage}
                        alt={about.heroAlt}
                        width={1400}
                        height={933}
                        eager
                        tag="Portrait of the maker"
                    />
                </div>
            </section>

            <section className="tpl-lumen-section">
                <div className="tpl-lumen-container">
                    <Reveal>
                        <div className="tpl-lumen-magazine">
                            <div className="tpl-lumen-magazine-media">
                                <DarkroomImage
                                    src={about.studioImage}
                                    alt={about.studioAlt}
                                    width={1400}
                                    height={1050}
                                    tag="Studio"
                                />
                            </div>
                            <div>
                                {about.bio.map((para) => (
                                    <p key={para.slice(0, 24)} className="tpl-lumen-body" style={{ marginBottom: 20 }}>
                                        {para}
                                    </p>
                                ))}
                                <div className="tpl-lumen-stats">
                                    {about.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <strong>{stat.value}</strong>
                                            <span>{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">{about.process.eyebrow}</p>
                        <h2>{about.process.title}</h2>
                    </Reveal>
                    <div className="tpl-lumen-steps" style={{ marginTop: 40 }}>
                        {about.process.steps.map((step, i) => (
                            <Reveal key={step.num} delay={i * 80}>
                                <article className="tpl-lumen-step">
                                    <DarkroomImage
                                        src={step.image}
                                        alt={step.alt}
                                        width={900}
                                        height={675}
                                        tag={step.num}
                                    />
                                    <p className="num">{step.num}</p>
                                    <h3>{step.title}</h3>
                                    <p>{step.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-lumen-section" style={{ paddingTop: 0 }}>
                <div className="tpl-lumen-container">
                    <Reveal>
                        <div className="tpl-lumen-press">
                            <p className="tpl-lumen-eyebrow">Selected clients</p>
                            <h2>Quiet rooms. Loud brands.</h2>
                            <div className="tpl-lumen-press-logos">
                                {about.clients.map((name) => (
                                    <span key={name}>{name}</span>
                                ))}
                            </div>
                            <div className="tpl-lumen-actions">
                                <a
                                    href="#/inquiry"
                                    className="tpl-lumen-btn tpl-lumen-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/inquiry');
                                    }}
                                >
                                    Work together
                                </a>
                                <a
                                    href="#/series"
                                    className="tpl-lumen-link"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/series');
                                    }}
                                >
                                    View the series
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
